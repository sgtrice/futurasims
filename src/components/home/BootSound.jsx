import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

function noiseBuffer(ctx, seconds) {
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  return buffer;
}

// A short synthesized "system booting" cue: fan spin-up, rising hum, confirm chime.
function playBoot(ctx) {
  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.9, now);
  master.connect(ctx.destination);

  const hum = ctx.createOscillator();
  hum.type = "sine";
  hum.frequency.setValueAtTime(46, now);
  hum.frequency.exponentialRampToValueAtTime(210, now + 1.1);
  const humGain = ctx.createGain();
  humGain.gain.setValueAtTime(0.22, now);
  humGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
  hum.connect(humGain).connect(master);
  hum.start(now);
  hum.stop(now + 1.6);

  const air = ctx.createBufferSource();
  air.buffer = noiseBuffer(ctx, 1.7);
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.value = 1.1;
  filter.frequency.setValueAtTime(280, now);
  filter.frequency.exponentialRampToValueAtTime(2800, now + 1.2);
  const airGain = ctx.createGain();
  airGain.gain.setValueAtTime(0.0001, now);
  airGain.gain.exponentialRampToValueAtTime(0.16, now + 0.45);
  airGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.7);
  air.connect(filter).connect(airGain).connect(master);
  air.start(now);

  [880, 1320, 1760].forEach((frequency, index) => {
    const at = now + 1.15 + index * 0.09;
    const tone = ctx.createOscillator();
    tone.type = "triangle";
    tone.frequency.value = frequency;
    const toneGain = ctx.createGain();
    toneGain.gain.setValueAtTime(0.0001, at);
    toneGain.gain.exponentialRampToValueAtTime(0.14, at + 0.02);
    toneGain.gain.exponentialRampToValueAtTime(0.0001, at + 0.9);
    tone.connect(toneGain).connect(master);
    tone.start(at);
    tone.stop(at + 1);
  });
}

export default function BootSound() {
  const ctxRef = useRef(null);
  const [on, setOn] = useState(false);

  const ensureContext = () => {
    if (ctxRef.current) return ctxRef.current;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctxRef.current = new AudioCtx();
    return ctxRef.current;
  };

  // Most browsers block sound until a gesture, so this only succeeds where it is allowed.
  useEffect(() => {
    const ctx = ensureContext();
    if (!ctx) return undefined;
    ctx
      .resume()
      .then(() => {
        if (ctx.state !== "running") return;
        playBoot(ctx);
        setOn(true);
      })
      .catch(() => {});
    return () => {
      ctx.close();
      ctxRef.current = null;
    };
  }, []);

  const toggle = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx) return;
    if (on) {
      ctx.suspend();
      setOn(false);
      return;
    }
    setOn(true);
    ctx.resume();
    playBoot(ctx);
  }, [on]);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/80 backdrop-blur transition-colors duration-300 hover:border-[hsl(var(--neon-blue))] hover:text-[hsl(var(--neon-blue))]"
    >
      {on ? <Volume2 className="h-3.5 w-3.5" aria-hidden="true" /> : <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />}
      Boot sound {on ? "on" : "off"}
    </button>
  );
}