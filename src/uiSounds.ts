let audioContext: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;

function getAudioContext() {
  if (typeof window === 'undefined' || !window.AudioContext) return null;
  audioContext ??= new window.AudioContext();
  if (audioContext.state === 'suspended') void audioContext.resume().catch(() => undefined);
  return audioContext;
}

export function unlockUiAudio() { getAudioContext(); }

function playPaperSweep(opening: boolean, duration: number, volume: number) {
  const context = getAudioContext();
  if (!context) return;
  const now = context.currentTime;
  if (!noiseBuffer) {
    noiseBuffer = context.createBuffer(1, Math.ceil(context.sampleRate * 0.32), context.sampleRate);
    const samples = noiseBuffer.getChannelData(0);
    for (let i = 0; i < samples.length; i += 1) samples[i] = (Math.random() * 2 - 1) * 0.7;
  }
  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  source.buffer = noiseBuffer;
  filter.type = 'bandpass';
  filter.Q.value = 0.65;
  filter.frequency.setValueAtTime(opening ? 850 : 1700, now);
  filter.frequency.exponentialRampToValueAtTime(opening ? 2400 : 520, now + duration);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + duration * 0.22);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(context.destination);
  source.start(now);
  source.stop(now + duration);
}

function playTone(frequency: number, endFrequency: number, startAt: number, duration: number, volume: number) {
  const context = getAudioContext();
  if (!context) return;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(frequency, startAt);
  oscillator.frequency.exponentialRampToValueAtTime(endFrequency, startAt + duration);
  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.01);
}

export function playDrawerSound(opening: boolean) {
  playPaperSweep(opening, 0.2, 0.16);
  const context = getAudioContext();
  if (context) playTone(opening ? 210 : 250, opening ? 150 : 180, context.currentTime + 0.025, 0.12, 0.025);
}

export function playCertificateSlideSound() {
  playPaperSweep(true, 0.24, 0.12);
  const context = getAudioContext();
  if (context) {
    const now = context.currentTime;
    playTone(520, 760, now + 0.025, 0.13, 0.027);
    playTone(780, 610, now + 0.11, 0.1, 0.014);
  }
}
