/* LinguaTrail audio: Spanish speech, listening to the learner, and small feedback sounds.
 * Uses the device's own Spanish voice and reports when there isn't one. */
window.AUDIO = (() => {
  const syn = window.speechSynthesis; let voice = null, settled = false, srOff = false, run = 0;
  const pick = () => {
    const v = (syn?.getVoices?.() || []).filter(x => /^es([-_]|$)/i.test(x.lang));
    const rank = x => { const k = ['es-mx', 'es-us', 'es-419', 'es-co', 'es-ar', 'es-es'].indexOf(x.lang.toLowerCase().replace('_', '-')); return k < 0 ? 9 : k; };
    voice = v.sort((a, b) => rank(a) - rank(b))[0] || null;
  };
  try { pick(); syn?.addEventListener?.('voiceschanged', pick); } catch {}
  const ready = new Promise(r => setTimeout(r, 900)).then(() => { settled = true; });

  function byDevice(text, rate) {
    return new Promise((res, rej) => {
      const u = new SpeechSynthesisUtterance(text); u.voice = voice; u.lang = voice.lang; u.rate = rate;
      let started = false; const t = setTimeout(() => started || (syn.cancel(), rej(new Error('silent'))), 2500);
      u.onstart = () => { started = true; }; u.onend = () => { clearTimeout(t); res(); };
      u.onerror = e => { clearTimeout(t); /interrupted|canceled/.test(e.error) ? res() : rej(e); };
      syn.cancel(); syn.speak(u);
    });
  }
  async function say(text, rate = 1) {
    const me = ++run;
    if (voice) try { return await byDevice(text, rate); } catch { if (me !== run) return; }
    if (me === run) throw new Error('none');
  }
  const stop = () => { run++; try { syn?.cancel(); } catch {} };

  /* Listening to the learner. Must be called straight from a click. */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canHear = () => !!SR && !srOff;
  let active = null;
  function hear() {
    if (SR && !srOff) return new Promise((res, rej) => {
      const r = new SR(); r.lang = 'es-MX'; r.maxAlternatives = 4; r.interimResults = false; let out = null; active = () => r.stop();
      r.onresult = e => { out = [...e.results[0]].map(a => a.transcript); };
      r.onerror = e => { if (/not-allowed|service|audio-capture/.test(e.error)) { srOff = true; rej(new Error('blocked')); } else rej(new Error('quiet')); };
      r.onend = () => { active = null; out ? res(out) : rej(new Error('quiet')); };
      try { r.start(); } catch { srOff = true; rej(new Error('blocked')); }
    });
    return Promise.reject(new Error('blocked'));
  }

  let ctx;
  function chime(ok) {
    try {
      ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume?.();
      (ok ? [523, 784] : [330, 294]).forEach((f, k) => { const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + k * .11; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.11, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .26); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .28); });
    } catch {}
  }
  return { ready, say, stop, hear, stopHearing: () => active?.(), chime, canHear, canSay: () => !!voice , settled: () => settled };
})();
