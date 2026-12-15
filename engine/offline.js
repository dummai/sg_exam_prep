window.SGOffline = (function () {
  const serviceWorker = navigator.serviceWorker;
  const pageVersion = document.querySelector('meta[name="sg-version"]').content;
  const banner = document.getElementById('update-banner');
  const updateButton = document.getElementById('update-app');
  const updateText = document.getElementById('update-status');
  let registration, installed, roundActive = false, applying = false, statusError = false;

  function render() {
    const status = document.getElementById('offline-status');
    if (status) {
      status.textContent = installed?.ready ? `พร้อมใช้งานออฟไลน์ · ${installed.version}`
        : !serviceWorker ? 'เบราว์เซอร์นี้ไม่รองรับการใช้งานออฟไลน์'
          : statusError ? 'ยังไม่พร้อมใช้งานออฟไลน์ ลองเปิดแอปใหม่ขณะออนไลน์'
            : 'กำลังตรวจสอบการใช้งานออฟไลน์…';
    }
    const activeUpdate = installed?.ready && installed.version !== pageVersion;
    banner.hidden = roundActive || !(registration?.waiting || activeUpdate || applying);
    updateButton.disabled = applying;
    if (applying) updateText.textContent = 'กำลังเปิดแอปเวอร์ชันใหม่…';
    else if (!updateText.dataset.error || banner.hidden) updateText.textContent = 'มีแอปเวอร์ชันใหม่พร้อมใช้';
  }

  function checkStatus() {
    const controller = serviceWorker?.controller;
    if (!controller) return;
    const channel = new MessageChannel();
    const timer = setTimeout(() => {
      channel.port1.close();
      if (controller !== serviceWorker.controller) return;
      installed = undefined;
      statusError = true;
      render();
    }, 3000);
    channel.port1.onmessage = event => {
      clearTimeout(timer);
      channel.port1.close();
      if (controller !== serviceWorker.controller) return;
      installed = event.data;
      statusError = !installed.ready;
      render();
    };
    controller.postMessage({ type: 'SG_OFFLINE_STATUS' }, [channel.port2]);
  }

  updateButton.onclick = () => {
    if (roundActive || applying) return;
    delete updateText.dataset.error;
    if (registration?.waiting) {
      applying = true;
      render();
      registration.waiting.postMessage({ type: 'SG_APPLY_UPDATE' });
      setTimeout(() => {
        if (!applying) return;
        applying = false;
        updateText.dataset.error = 'true';
        updateText.textContent = 'อัปเดตยังไม่สำเร็จ ลองอีกครั้ง';
        render();
      }, 10000);
    } else if (installed?.ready && installed.version !== pageVersion) {
      window.location.reload();
    }
  };

  if (serviceWorker) {
    serviceWorker.addEventListener('controllerchange', () => {
      if (applying && !roundActive) {
        applying = false;
        window.location.reload();
        return;
      }
      checkStatus();
    });
    serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
      registration = reg;
      function watch(worker) {
        worker?.addEventListener('statechange', () => {
          if (worker.state === 'redundant' && !serviceWorker.controller) statusError = true;
          render();
        });
      }
      reg.addEventListener('updatefound', () => watch(reg.installing));
      watch(reg.installing);
      checkStatus();
      render();
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) return;
        checkStatus();
        reg.update().catch(() => {});
      });
    }).catch(() => { statusError = true; render(); });
  }
  return {
    setRoundActive(active) { roundActive = active; render(); },
    applying: () => applying,
    render,
    checkStatus
  };
})();
