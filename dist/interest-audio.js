(() => {
  'use strict';
  const toggle = document.getElementById('interest-sound-toggle');
  if (!toggle) return;
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  const storageKey = 'portfolio-interest-sound';
  let enabled = true;
  try { enabled = localStorage.getItem(storageKey) !== 'off'; } catch (_) { /* Storage can be unavailable in private browsing. */ }
  let context, output, request = 0;
  const sources = new Set();
  const recordings = Object.fromEntries(['baseball', 'books', 'dev'].map(name => [
    `${name}-interest`, document.getElementById(`interest-sound-${name}`)
  ]));
  const label = toggle.querySelector('[data-sound-label]');

  function render() {
    toggle.setAttribute('aria-pressed', String(enabled));
    label.textContent = enabled ? '효과음 켜짐' : '효과음 꺼짐';
    toggle.title = enabled ? '클릭하면 효과음을 끕니다' : '클릭하면 효과음을 켭니다';
  }
  function stop() {
    request++;
    sources.forEach(source => { try { source.stop(); } catch (_) { /* Already ended. */ } });
    sources.clear();
    Object.values(recordings).forEach(audio => { audio.pause(); audio.currentTime = 0; });
  }
  function schedule(source, filter, time, duration, volume) {
    const envelope = context.createGain();
    envelope.gain.setValueAtTime(0, time);
    envelope.gain.linearRampToValueAtTime(volume, time + Math.min(.008, duration / 4));
    envelope.gain.exponentialRampToValueAtTime(.0001, time + duration);
    if (filter) { source.connect(filter); filter.connect(envelope); }
    else source.connect(envelope);
    envelope.connect(output);
    sources.add(source);
    source.onended = () => {
      sources.delete(source);
      source.disconnect();
      if (filter) filter.disconnect();
      envelope.disconnect();
    };
    source.start(time);
    source.stop(time + duration + .01);
  }
  function tone(time, frequency, duration, volume, type = 'sine', endFrequency = frequency) {
    const source = context.createOscillator();
    source.type = type;
    source.frequency.setValueAtTime(frequency, time);
    source.frequency.exponentialRampToValueAtTime(endFrequency, time + duration);
    schedule(source, null, time, duration, volume);
  }
  async function play(id) {
    if (!enabled || !AudioEngine) return;
    stop();
    const currentRequest = request;
    try {
      const recording = recordings[id];
      if (recording) {
        recording.volume = id === 'baseball-interest' ? .6 : .24;
        await recording.play();
        return;
      }
      if (!context) {
        context = new AudioEngine();
        output = context.createGain();
        output.gain.value = .12;
        output.connect(context.destination);
      }
      if (context.state === 'suspended') await context.resume();
      if (!enabled || currentRequest !== request || context.state !== 'running') return;
      const time = context.currentTime + .01;
      if (id === 'music-interest') {
        [523.25, 659.25, 783.99].forEach((frequency, index) => tone(time + index * .09, frequency, .23, .32));
      }
    } catch (_) { /* Audio failure must never block an introduction dialog. */ }
  }
  render();
  if (!AudioEngine) {
    toggle.disabled = true;
    label.textContent = '효과음 미지원';
    toggle.setAttribute('aria-pressed', 'false');
    return;
  }
  toggle.addEventListener('click', () => {
    enabled = !enabled;
    if (!enabled) stop();
    try { localStorage.setItem(storageKey, enabled ? 'on' : 'off'); } catch (_) { /* Keep the in-memory preference. */ }
    render();
  });
  document.querySelectorAll('.interest-baseball').forEach(trigger => {
    trigger.addEventListener('click', () => { void play(trigger.id); });
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
})();
