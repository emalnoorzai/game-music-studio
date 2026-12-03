
// 1. Musical Presets for Different Computer Game States (MIDI Note Numbers)
const SCENES = {
  exploration: {
    name: "Mystic Exploration",
    scaleName: "D Dorian",
    defaultBpm: 95,
    waveType: "triangle",
    bassNotes: [38, 38, 45, 45, 41, 41, 43, 43],
    leadNotes: [62, 65, 69, 72, 74, 72, 69, 65]
  },
  combat: {
    name: "Neon Cyber Combat",
    scaleName: "A Minor Pentatonic",
    defaultBpm: 132,
    waveType: "sawtooth",
    bassNotes: [33, 33, 33, 36, 33, 33, 40, 38],
    leadNotes: [57, 60, 64, 67, 69, 67, 64, 60]
  },
  boss: {
    name: "Final Boss Arena",
    scaleName: "E Phrygian Dominant",
    defaultBpm: 150,
    waveType: "sawtooth",
    bassNotes: [28, 28, 29, 28, 28, 31, 29, 28],
    leadNotes: [52, 53, 56, 57, 59, 60, 56, 53]
  },
  victory: {
    name: "Victory Fanfare",
    scaleName: "C Lydian",
    defaultBpm: 118,
    waveType: "sine",
    bassNotes: [36, 43, 48, 43, 41, 48, 43, 48],
    leadNotes: [60, 64, 67, 71, 72, 71, 74, 72]
  }
};

// Application State
let currentSceneKey = "exploration";
let isPlaying = false;
let stepIndex = 0;
let timerId = null;

// Web Audio API Nodes
let audioCtx = null;
let masterGain = null;
let filterNode = null;
let analyser = null;

// DOM Elements
const playBtn = document.getElementById("playBtn");
const stopBtn = document.getElementById("stopBtn");
const sceneCards = document.querySelectorAll(".scene-card");
const bpmSlider = document.getElementById("bpmSlider");
const filterSlider = document.getElementById("filterSlider");
const volumeSlider = document.getElementById("volumeSlider");
const bpmValue = document.getElementById("bpmValue");
const filterValue = document.getElementById("filterValue");
const volumeValue = document.getElementById("volumeValue");
const stemBass = document.getElementById("stemBass");
const stemLead = document.getElementById("stemLead");
const stemDrums = document.getElementById("stemDrums");
const jsonPreview = document.getElementById("jsonPreview");
const exportBtn = document.getElementById("exportBtn");
const canvas = document.getElementById("visualizer");
const canvasCtx = canvas.getContext("2d");

// Convert MIDI note number to Frequency in Hertz: f = 440 * 2^((n - 69) / 12)
function midiToFreq(midiNote) {
  return 440 * Math.pow(2, (midiNote - 69) / 12);
}

// Initialize Web Audio Graph on first user interaction
function initAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();

    filterNode = audioCtx.createBiquadFilter();
    filterNode.type = "lowpass";
    filterNode.frequency.value = Number(filterSlider.value);

    masterGain = audioCtx.createGain();
    masterGain.gain.value = Number(volumeSlider.value) / 100;

    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;

    // Connect Audio Graph: Filter -> Master Gain -> Analyser -> Speakers
    filterNode.connect(masterGain);
    masterGain.connect(analyser);
    analyser.connect(audioCtx.destination);

    drawVisualizer();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

// Synthesize a single musical note
function triggerTone(freq, type, duration, gainAmount) {
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const noteGain = audioCtx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  // ADSR-style volume envelope to prevent audio clicking
  noteGain.gain.setValueAtTime(0.001, now);
  noteGain.gain.exponentialRampToValueAtTime(gainAmount, now + 0.02);
  noteGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(noteGain);
  noteGain.connect(filterNode);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

// Synthesize percussive kick/hi-hat pulse
function triggerDrum(isKick) {
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const drumGain = audioCtx.createGain();

  if (isKick) {
    osc.type = "sine";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
    drumGain.gain.setValueAtTime(0.45, now);
    drumGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
  } else {
    osc.type = "square";
    osc.frequency.setValueAtTime(950, now);
    drumGain.gain.setValueAtTime(0.07, now);
    drumGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
  }

  osc.connect(drumGain);
  drumGain.connect(filterNode);
  osc.start(now);
  osc.stop(now + 0.18);
}

// Step Sequencer Loop
function playStep() {
  const scene = SCENES[currentSceneKey];
  const idx = stepIndex % 8;
  const stepSeconds = (60 / Number(bpmSlider.value)) / 2;

  if (stemBass.checked) {
    triggerTone(midiToFreq(scene.bassNotes[idx]), "triangle", stepSeconds * 0.9, 0.28);
  }
  if (stemLead.checked) {
    triggerTone(midiToFreq(scene.leadNotes[idx]), scene.waveType, stepSeconds * 0.75, 0.16);
  }
  if (stemDrums.checked) {
    triggerDrum(idx % 2 === 0);
  }

  stepIndex++;
}

function startSequencer() {
  initAudio();
  if (isPlaying) return;
  isPlaying = true;
  playBtn.disabled = true;
  stopBtn.disabled = false;

  const intervalMs = (60 / Number(bpmSlider.value) / 2) * 1000;
  playStep();
  timerId = setInterval(playStep, intervalMs);
}

function stopSequencer() {
  isPlaying = false;
  clearInterval(timerId);
  playBtn.disabled = false;
  stopBtn.disabled = true;
}

function restartIfPlaying() {
  if (isPlaying) {
    stopSequencer();
    startSequencer();
  }
}

// Update Live JSON Config Display
function updateConfigPreview() {
  const scene = SCENES[currentSceneKey];
  const config = {
    gameState: currentSceneKey,
    trackTitle: scene.name,
    musicalScale: scene.scaleName,
    tempoBPM: Number(bpmSlider.value),
    lowPassFilterHz: Number(filterSlider.value),
    activeStems: {
      bass: stemBass.checked,
      leadArpeggio: stemLead.checked,
      percussion: stemDrums.checked
    }
  };
  jsonPreview.textContent = JSON.stringify(config, null, 2);
  return config;
}

// Live Spectrum Visualizer via HTML5 Canvas
function drawVisualizer() {
  requestAnimationFrame(drawVisualizer);
  if (!analyser) return;

  const bufferLength = analyser.frequencyBinCount;
  const dataArray = new Uint8Array(bufferLength);
  analyser.getByteFrequencyData(dataArray);

  canvasCtx.fillStyle = "#090d16";
  canvasCtx.fillRect(0, 0, canvas.width, canvas.height);

  const barWidth = (canvas.width / bufferLength) * 2.2;
  let x = 0;

  for (let i = 0; i < bufferLength; i++) {
    const barHeight = (dataArray[i] / 255) * canvas.height;
    canvasCtx.fillStyle = `rgb(56, ${140 + Math.floor(barHeight / 2)}, 248)`;
    canvasCtx.fillRect(x, canvas.height - barHeight, barWidth - 2, barHeight);
    x += barWidth;
  }
}

// Event Listeners
playBtn.addEventListener("click", startSequencer);
stopBtn.addEventListener("click", stopSequencer);

sceneCards.forEach((card) => {
  card.addEventListener("click", () => {
    sceneCards.forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    currentSceneKey = card.dataset.scene;

    const preset = SCENES[currentSceneKey];
    bpmSlider.value = preset.defaultBpm;
    bpmValue.textContent = preset.defaultBpm;

    updateConfigPreview();
    restartIfPlaying();
  });
});

bpmSlider.addEventListener("input", () => {
  bpmValue.textContent = bpmSlider.value;
  updateConfigPreview();
  restartIfPlaying();
});

filterSlider.addEventListener("input", () => {
  filterValue.textContent = filterSlider.value;
  if (filterNode) {
    filterNode.frequency.setValueAtTime(Number(filterSlider.value), audioCtx.currentTime);
  }
  updateConfigPreview();
});

volumeSlider.addEventListener("input", () => {
  volumeValue.textContent = volumeSlider.value;
  if (masterGain) {
    masterGain.gain.setValueAtTime(Number(volumeSlider.value) / 100, audioCtx.currentTime);
  }
});

[stemBass, stemLead, stemDrums].forEach((checkbox) => {
  checkbox.addEventListener("change", updateConfigPreview);
});

exportBtn.addEventListener("click", () => {
  const config = updateConfigPreview();
  const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `game-audio-${currentSceneKey}.json`;
  link.click();
  URL.revokeObjectURL(url);
});

// Initialize preview on load
updateConfigPreview();
