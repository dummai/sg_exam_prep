/* The app uses local voices so speech can work in airplane mode. */
window.SGSpeech = (function () {
  const synth = window.speechSynthesis;
  const locales = { en: 'en-US', th: 'th-TH', zh: 'zh-CN' };
  const blanks = { en: ' blank ', th: ' จุด จุด จุด ', zh: ' 什么 ' };
  const normalise = tag => tag.replace(/_/g, '-').toLowerCase();
  let active;

  function voices(lang) {
    const locale = normalise(locales[lang] || locales.th);
    const base = locale.split('-')[0];
    return (synth?.getVoices() || [])
      .filter(voice => voice.localService && normalise(voice.lang).split('-')[0] === base)
      .sort((a, b) => Number(normalise(b.lang) === locale) - Number(normalise(a.lang) === locale));
  }

  function script(text, lang) {
    return text.replace(/_+/g, blanks[lang] || blanks.th).replace(/\s+/g, ' ').trim();
  }

  function stop() {
    if (!active) return;
    const last = active;
    active = null;
    clearTimeout(last.timer);
    synth.cancel();
    last.report('stopped');
  }

  function play(text, lang, settings = {}, report = () => {}) {
    stop();
    const available = voices(lang);
    const voice = available.find(v => v.voiceURI === settings.voices?.[lang]) || available[0];
    if (!synth || !window.SpeechSynthesisUtterance || !voice || !text.trim()) {
      report('unavailable');
      return;
    }
    const utterance = new SpeechSynthesisUtterance(script(text, lang));
    utterance.voice = voice;
    utterance.lang = voice.lang.replace(/_/g, '-');
    utterance.rate = (lang === 'th' ? 0.9 : 0.8) * (settings.slow ? 0.75 : 1);
    const playback = { utterance, report, timer: null };
    active = playback;

    function finish(status, cancel = false) {
      if (active !== playback) return;
      active = null;
      clearTimeout(playback.timer);
      if (cancel) synth.cancel();
      report(status);
    }
    const failed = () => finish('failed', true);
    utterance.onstart = () => {
      if (active !== playback) return;
      clearTimeout(playback.timer);
      playback.timer = setTimeout(failed, Math.max(15000, utterance.text.length * 240));
      report('playing');
    };
    utterance.onend = () => finish('ended');
    utterance.onerror = failed;
    report('starting');
    // Safari can refuse delayed speech. Keep speak() in the tap handler and
    // turn a silent failure into an actionable error after five seconds.
    playback.timer = setTimeout(failed, 5000);
    try { synth.speak(utterance); } catch { failed(); }
  }

  function onVoicesChanged(render) {
    synth?.addEventListener('voiceschanged', render);
    return () => synth?.removeEventListener('voiceschanged', render);
  }

  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  window.addEventListener('pagehide', stop);
  return { voices, script, play, stop, onVoicesChanged };
})();
