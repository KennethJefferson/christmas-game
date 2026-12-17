(() => {
  let context,
    muted = false,
    music = false,
    beat = 0,
    next = 0;
  const melody = [0, 4, 7, 12, 11, 7, 4, 2, 5, 9, 12, 14, 11, 7, 2, -1];
  const sounds = {
    gift: [12, 16],
    coal: [-5, -10, -15],
    star: [7, 12, 16, 19],
    shift: [2],
    full: [12, 16, 19, 24],
    win: [0, 4, 7, 12, 16, 19, 24],
    loss: [7, 5, 2, -5],
    start: [0, 7, 12],
  };
  function tone(note, delay, volume, wave = "sine") {
    if (!context || muted) return;
    const at = context.currentTime + delay;
    const source = context.createOscillator(),
      gain = context.createGain();
    source.type = wave;
    source.frequency.value = 261.63 * 2 ** (note / 12);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.linearRampToValueAtTime(volume, at + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.34);
    source.connect(gain).connect(context.destination);
    source.start(at);
    source.stop(at + 0.35);
  }
  Sleigh.audio = {
    unlock() {
      try {
        context ??= new AudioContext();
        if (context.state === "suspended") context.resume().catch(() => {});
      } catch {}
    },
    toggle(id) {
      if (id === "music") music = !music;
      else muted = !muted;
      document
        .getElementById(id)
        .setAttribute("aria-pressed", id === "music" ? music : !muted);
    },
    tick() {
      if (!music || !context || muted || context.currentTime < next) return;
      next = context.currentTime + 0.24;
      tone(melody[beat], 0, 0.034);
      if (beat % 4 === 0) tone(melody[beat] - 12, 0, 0.055, "triangle");
      beat = (beat + 1) % melody.length;
    },
    play(name, count = 0) {
      const notes =
        name === "deliver"
          ? [0, 4, 7, 12, 16, 19].slice(0, count + 1)
          : sounds[name];
      notes.forEach((note, i) =>
        tone(
          note,
          i * 0.075,
          name === "shift" ? 0.025 : 0.095,
          name === "coal" ? "sawtooth" : "triangle",
        ),
      );
    },
  };
})();
