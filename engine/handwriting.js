/* Keep strokes as points relative to the canvas, so a resize can redraw them. */
window.SGHandwriting = function (canvas, modeSelect, undo, clear, initialMode, saveMode) {
  const ctx = canvas.getContext('2d');
  const strokes = [];
  let active = null, penUsed = false, locked = false;
  let width, height, dpr;
  modeSelect.value = initialMode;
  if (!modeSelect.value) modeSelect.value = 'auto';
  canvas.style.touchAction = 'none';

  function syncButtons() {
    undo.disabled = clear.disabled = locked || strokes.length === 0;
    modeSelect.disabled = locked;
  }

  function draw(point, previous) {
    ctx.fillStyle = ctx.strokeStyle = '#1d3557';
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.lineWidth = point.size;
    ctx.beginPath();
    if (!previous || (point.x === previous.x && point.y === previous.y)) {
      ctx.arc(point.x * width, point.y * height, point.size / 2, 0, 2 * Math.PI);
      ctx.fill();
    } else {
      ctx.moveTo(previous.x * width, previous.y * height);
      ctx.lineTo(point.x * width, point.y * height);
      ctx.stroke();
    }
  }

  function redraw() {
    ctx.clearRect(0, 0, width, height);
    for (const stroke of strokes) stroke.forEach((point, i) => draw(point, stroke[i - 1]));
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    width = rect.width;
    height = rect.height;
    dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redraw();
  }

  function endStroke() {
    if (!active) return;
    const { id } = active;
    active = null;
    if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
  }

  function addPoint(event, rect) {
    const point = {
      x: (event.clientX - rect.left) / rect.width,
      y: (event.clientY - rect.top) / rect.height,
      size: active.kind === 'pen' ? 2 + (event.pressure || 0.5) * 5 : 5
    };
    const points = strokes.at(-1);
    draw(point, points.at(-1));
    points.push(point);
  }

  canvas.addEventListener('pointerdown', event => {
    if (locked || event.button !== 0) return;
    const mode = modeSelect.value;
    const kind = event.pointerType;
    if (kind === 'touch' && (mode === 'pen' || (mode === 'auto' && penUsed))) return;
    if (mode === 'finger' && kind === 'pen') return;
    if (active) {
      if (mode !== 'auto' || kind !== 'pen' || active.kind !== 'touch') return;
      endStroke();
      strokes.pop();
      redraw();
    }
    if (kind === 'pen') penUsed = true;
    active = { id: event.pointerId, kind };
    canvas.setPointerCapture(event.pointerId);
    strokes.push([]);
    addPoint(event, canvas.getBoundingClientRect());
    syncButtons();
  });
  canvas.addEventListener('pointermove', event => {
    if (event.pointerId !== active?.id) return;
    const rect = canvas.getBoundingClientRect();
    const points = event.getCoalescedEvents?.();
    for (const point of points?.length ? points : [event]) addPoint(point, rect);
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(type, event => { if (event.pointerId === active?.id) endStroke(); });
  }
  modeSelect.onchange = () => {
    endStroke();
    penUsed = false;
    saveMode(modeSelect.value);
  };
  undo.onclick = () => {
    endStroke();
    strokes.pop();
    redraw();
    syncButtons();
  };
  clear.onclick = () => {
    if (strokes.length && !confirm('ลบที่เขียนทั้งหมดในข้อนี้?')) return;
    endStroke();
    strokes.length = 0;
    redraw();
    syncButtons();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  syncButtons();
  return {
    lock() { locked = true; endStroke(); syncButtons(); },
    dispose() { observer.disconnect(); endStroke(); }
  };
};
