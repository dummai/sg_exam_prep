/* Shared helpers and the subject registry. Banks call SG.register(subject). */
window.SG = (function () {
  const subjects = [];

  function register(s) { subjects.push(s); }

  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function sample(arr, n) { return shuffle(arr).slice(0, n); }

  /* Multiple-choice options: correct answer plus distinct distractors, shuffled. */
  function options(correct, distractors, n = 3) {
    const set = [String(correct)];
    for (const d of shuffle(distractors.map(String))) {
      if (set.length >= n) break;
      if (!set.includes(d)) set.push(d);
    }
    return shuffle(set);
  }
  /* Numeric distractors near the answer (common slips: +-1, +-10, swapped digits). */
  function nearNums(x, lo = 0, hi = 100) {
    const c = [x + 1, x - 1, x + 10, x - 10, x + 2, x - 2];
    const s = String(x);
    if (s.length === 2 && s[0] !== s[1]) c.push(Number(s[1] + s[0]));
    return c.filter(v => v >= lo && v <= hi && v !== x);
  }

  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
    'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function numWord(n) {
    if (n === 100) return 'one hundred';
    if (n < 20) return ONES[n];
    return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  }
  const TH_DIGITS = '๐๑๒๓๔๕๖๗๘๙';
  const thaiDigits = n => String(n).replace(/[0-9]/g, d => TH_DIGITS[d]);
  const TH_NUM = ['ศูนย์', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า'];
  function thaiWord(n) {
    if (n === 100) return 'หนึ่งร้อย';
    if (n < 10) return TH_NUM[n];
    const t = Math.floor(n / 10), o = n % 10;
    let s = t === 1 ? 'สิบ' : t === 2 ? 'ยี่สิบ' : TH_NUM[t] + 'สิบ';
    if (o === 1) s += 'เอ็ด'; else if (o > 0) s += TH_NUM[o];
    return s;
  }

  /* Analog clock as SVG. minute is 0 or 30 for Grade 1. */
  function clockSVG(hour, minute) {
    const cx = 100, cy = 100;
    let marks = '';
    for (let i = 1; i <= 12; i++) {
      const a = (i * 30 - 90) * Math.PI / 180;
      marks += `<text x="${cx + 74 * Math.cos(a)}" y="${cy + 74 * Math.sin(a) + 8}" text-anchor="middle" font-size="22" font-weight="700" fill="#333">${i}</text>`;
    }
    const ha = ((hour % 12) * 30 + minute * 0.5 - 90) * Math.PI / 180;
    const ma = (minute * 6 - 90) * Math.PI / 180;
    return `<svg viewBox="0 0 200 200" class="clock"><circle cx="100" cy="100" r="95" fill="#fff" stroke="#ff7b54" stroke-width="8"/>${marks}
      <line x1="100" y1="100" x2="${cx + 45 * Math.cos(ha)}" y2="${cy + 45 * Math.sin(ha)}" stroke="#1d3557" stroke-width="9" stroke-linecap="round"/>
      <line x1="100" y1="100" x2="${cx + 70 * Math.cos(ma)}" y2="${cy + 70 * Math.sin(ma)}" stroke="#e63946" stroke-width="5" stroke-linecap="round"/>
      <circle cx="100" cy="100" r="7" fill="#1d3557"/></svg>`;
  }

  /* Emoji repeated in groups, e.g. 3 groups of 4 apples. */
  function groupsHTML(groups, each, emoji) {
    let h = '<div class="groups">';
    for (let g = 0; g < groups; g++) h += `<span class="grp">${emoji.repeat(each)}</span>`;
    return h + '</div>';
  }

  return { subjects, register, rnd, pick, shuffle, sample, options, nearNums, numWord, thaiDigits, thaiWord, clockSVG, groupsHTML };
})();
