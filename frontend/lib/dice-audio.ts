'use client';

import type { DiceMaterialPreset } from './dice-geometry';

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;

function getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!audioCtx) {
        const AudioContextCtor =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioContextCtor) return null;
        audioCtx = new AudioContextCtor();
    }
    if (audioCtx.state === 'suspended') {
        void audioCtx.resume();
    }
    return audioCtx;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
        return noiseBuffer;
    }
    const length = Math.floor(ctx.sampleRate * 0.25);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.04));
    }
    noiseBuffer = buffer;
    return buffer;
}

/**
 * Tactile launch whoosh / rattle when the die is thrown.
 */
export function playRollStart(preset: DiceMaterialPreset, muted: boolean): void {
    if (muted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(preset === 'crimson-glass' ? 1800 : 900, now);
    filter.frequency.exponentialRampToValueAtTime(preset === 'titanium' ? 2600 : 1400, now + 0.14);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.16);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    src.start(now);
    src.stop(now + 0.18);
}

/**
 * Material-accurate physical bounce impact sound (resin clack / crystal clink / metal clank).
 */
export function playBounceImpact(
    preset: DiceMaterialPreset,
    intensity: number,
    muted: boolean
): void {
    if (muted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const vol = Math.max(0.08, Math.min(1, intensity));
    const pitchJitter = 0.92 + Math.random() * 0.16;

    // 1. Short percussive transient (filtered noise)
    const noise = ctx.createBufferSource();
    noise.buffer = getNoiseBuffer(ctx);

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value =
        (preset === 'crimson-glass' ? 3200 : preset === 'titanium' ? 2200 : 1350) * pitchJitter;
    noiseFilter.Q.value = preset === 'crimson-glass' ? 4.0 : 2.2;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.28 * vol, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.065);

    // 2. Material resonant body tone
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();

    if (preset === 'obsidian') {
        // Dense obsidian-plum resin clack + low tray thud
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(340 * pitchJitter, now);
        osc.frequency.exponentialRampToValueAtTime(115, now + 0.06);
        oscGain.gain.setValueAtTime(0.26 * vol, now);
        oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    } else if (preset === 'crimson-glass') {
        // Sharp crystalline glass clink with harmonic overtone
        osc.type = 'sine';
        osc.frequency.setValueAtTime(2480 * pitchJitter, now);
        osc.frequency.exponentialRampToValueAtTime(2180 * pitchJitter, now + 0.11);
        oscGain.gain.setValueAtTime(0.18 * vol, now);
        oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

        const overtone = ctx.createOscillator();
        const overtoneGain = ctx.createGain();
        overtone.type = 'sine';
        overtone.frequency.setValueAtTime(3920 * pitchJitter, now);
        overtoneGain.gain.setValueAtTime(0.09 * vol, now);
        overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        overtone.connect(overtoneGain);
        overtoneGain.connect(ctx.destination);
        overtone.start(now);
        overtone.stop(now + 0.1);
    } else {
        // Brushed titanium metallic ping
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1180 * pitchJitter, now);
        osc.frequency.exponentialRampToValueAtTime(980 * pitchJitter, now + 0.13);
        oscGain.gain.setValueAtTime(0.2 * vol, now);
        oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

        const partial = ctx.createOscillator();
        const partialGain = ctx.createGain();
        partial.type = 'sine';
        partial.frequency.setValueAtTime(1925 * pitchJitter, now);
        partialGain.gain.setValueAtTime(0.11 * vol, now);
        partialGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        partial.connect(partialGain);
        partialGain.connect(ctx.destination);
        partial.start(now);
        partial.stop(now + 0.12);
    }

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
}

/**
 * Result reveal cue: subtle lock-in click, radiant Crit chord, or low Fumble thud.
 */
export function playRollSettle(isCrit: boolean, isFumble: boolean, muted: boolean): void {
    if (muted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    if (isCrit) {
        const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 - E5 - G5 - C6
        notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            const t = now + idx * 0.055;
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0.001, t);
            gain.gain.linearRampToValueAtTime(0.13, t + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.42);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + 0.45);
        });
        return;
    }

    if (isFumble) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(145, now);
        osc.frequency.exponentialRampToValueAtTime(52, now + 0.38);

        const lowpass = ctx.createBiquadFilter();
        lowpass.type = 'lowpass';
        lowpass.frequency.value = 320;

        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.4);

        osc.connect(lowpass);
        lowpass.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.42);
        return;
    }

    // Clean subtle lock-in confirmation
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(660, now + 0.06);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
}
