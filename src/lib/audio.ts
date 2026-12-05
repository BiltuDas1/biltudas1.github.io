import soundsUrl from "../assets/sounds/effect.flac";

let audioContext: AudioContext | null = null;
let audioBuffer: AudioBuffer | null = null;
let loadingPromise: Promise<void> | null = null;

const SEGMENT_DURATION = 0.5;

type SoundName =
  | "click_01"
  | "click_02"
  | "click_03"
  | "click_04"
  | "click_05"
  | "click_06"
  | "pop_01"
  | "pop_02";

const soundIndexes: Record<SoundName, number> = {
  click_01: 0,
  click_02: 1,
  click_03: 2,
  click_04: 3,
  click_05: 4,
  click_06: 5,
  pop_01: 6,
  pop_02: 7,
};

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }

  return audioContext;
}

async function loadSounds(): Promise<void> {
  if (audioBuffer) return;

  if (!loadingPromise) {
    loadingPromise = (async () => {
      const context = getAudioContext();
      const response = await fetch(soundsUrl);

      if (!response.ok) {
        throw new Error(`Failed to load sounds: ${response.status}`);
      }

      const data = await response.arrayBuffer();
      audioBuffer = await context.decodeAudioData(data);
    })().catch((error) => {
      loadingPromise = null;
      throw error;
    });
  }

  return loadingPromise;
}

export async function playSound(sound: SoundName): Promise<void> {
  const index = soundIndexes[sound];
  const context = getAudioContext();

  if (context.state === "suspended") {
    await context.resume();
  }

  await loadSounds();

  const source = context.createBufferSource();

  source.buffer = audioBuffer!;
  source.connect(context.destination);

  source.start(0, index * SEGMENT_DURATION, SEGMENT_DURATION);
}
