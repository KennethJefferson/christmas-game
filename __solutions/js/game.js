(() => {
  const { art, audio } = Sleigh;
  const byId = (id) => document.getElementById(id);
  const lanes = [66, 128, 190],
    playerX = 90;
  let best = 0;
  try {
    best = Number(localStorage.getItem("sleigh.best")) || 0;
  } catch {}
  byId("best").textContent = best;
  let mode = "title",
    time = 0,
    distance = 0,
    run;
  function change(next) {
    mode = next;
    const flight = mode === "play";
    byId("intro").hidden = mode !== "title";
    for (const id of ["run", "bag", "pause"]) byId(id).hidden = !flight;
    byId("panel").hidden = flight || mode === "title";
    if (!byId("panel").hidden) {
      const paused = mode === "pause";
      document.querySelector("h2").textContent = paused
        ? "Flight paused"
        : mode === "win"
          ? "Merry Christmas!"
          : "Sleigh down!";
      byId("stats").textContent =
        run.score +
        " points   /   " +
        run.delivered +
        " delivered\nBest bag   " +
        run.largest +
        " / 5     •     " +
        Math.ceil(run.left) +
        "s left";
      byId("again").textContent = paused ? "RESUME" : "PLAY AGAIN";
      byId("hint").textContent =
        "Space to " + (paused ? "resume" : "replay") + "   •   R to restart";
    }
  }
  function start() {
    run = {
      lane: 1,
      y: 128,
      left: 60,
      lives: 3,
      bag: 0,
      shield: false,
      score: 0,
      delivered: 0,
      largest: 0,
      items: [],
      effects: [],
      invincible: 0,
      freeze: 0,
      spawn: 0,
      row: 0,
    };
    change("play");
    audio.play("start");
    hud();
  }
  function hud() {
    const state = [
      run.score,
      run.lives,
      run.shield,
      Math.ceil(run.left),
      run.bag,
    ].join();
    if (state === run.lastHud) return;
    run.lastHud = state;
    byId("score").textContent = run.score + " PTS";
    byId("life").textContent = "♥".repeat(run.lives) + (run.shield ? " ★" : "");
    byId("clock").textContent = Math.ceil(run.left) + "s";
    byId("bag").textContent = run.bag
      ? run.bag + "/5   ×" + run.bag + "    •    SPACE  +" + value(run.bag)
      : "0/5    •    More gifts = bigger bonus";
  }
  const value = (count) => 100 * count * count;
  function burst(label, color, x = playerX, y = run.y) {
    run.effects.push({ label, color, x, y, age: 0 });
  }
  function deliver() {
    if (!run.bag) return;
    const points = value(run.bag);
    run.score += points;
    run.delivered += run.bag;
    run.largest = Math.max(run.largest, run.bag);
    audio.play("deliver", run.bag);
    burst("+" + points, "#ffe068", playerX + 35);
    for (let i = 0; i < run.bag; i++)
      run.effects.push({ drop: true, x: playerX + i * 16, y: run.y, age: 0 });
    run.bag = 0;
    if (run.score > best) {
      best = run.score;
      byId("best").textContent = best;
      try {
        localStorage.setItem("sleigh.best", String(best));
      } catch {}
    }
  }
  function action(key) {
    if (key === "sound" || key === "music") return audio.toggle(key);
    if (key === "restart") return start();
    if (key === "pause") {
      if (mode === "play") change("pause");
      else if (mode === "pause") change("play");
      return;
    }
    if (key === "space") {
      if (mode === "pause") change("play");
      else if (mode !== "play") start();
      else deliver();
    } else if (mode === "play") {
      const lane = Math.min(2, Math.max(0, run.lane + (key === "up" ? -1 : 1)));
      if (lane !== run.lane) audio.play("shift");
      run.lane = lane;
    }
  }
  const keys = {
    Space: "space",
    ArrowUp: "up",
    ArrowDown: "down",
    KeyW: "up",
    KeyS: "down",
    Escape: "pause",
    KeyP: "pause",
    KeyM: "sound",
    KeyN: "music",
    KeyR: "restart",
  };
  addEventListener("keydown", (event) => {
    const key = keys[event.code];
    if (!key || event.ctrlKey || event.altKey || event.metaKey) return;
    event.preventDefault();
    if (!event.repeat) {
      audio.unlock();
      action(key);
    }
  });
  for (const id of ["play", "again", "sound", "music", "pause"])
    byId(id).onclick = (event) => {
      audio.unlock();
      event.currentTarget.blur();
      action(id === "play" || id === "again" ? "space" : id);
    };
  addEventListener("blur", () => {
    if (mode === "play") change("pause");
  });
  function spawn() {
    const row = run.row++;
    const target = row === 0 ? 1 : Math.floor(Math.random() * 3);
    const add = (lane, type) =>
      run.items.push({ x: 501, lane, type, green: row % 2 });
    add(target, row % 10 === 7 ? "star" : "gift");
    if (!row) return;
    const other = (target + 1 + Math.floor(Math.random() * 2)) % 3;
    add(other, "coal");
    if (run.left < 38 && Math.random() < 0.55) add(3 - target - other, "coal");
  }
  function collect(item) {
    const { type } = item;
    if (type === "coal") {
      if (run.invincible > 0) return;
      run.invincible = 1.15;
      if (run.shield) {
        run.shield = false;
        burst("BLOCK!", "#75fff0");
        audio.play("star");
      } else {
        run.lives--;
        run.bag = 0;
        run.freeze = 0.12;
        burst("OUCH!", "#ff7986");
        audio.play("coal");
        if (!run.lives) {
          change("loss");
          audio.play("loss");
        }
      }
    } else if (type === "star") {
      run.shield = true;
      burst("SHIELD", "#6affeb");
      audio.play("star");
    } else if (run.bag < 5) {
      run.bag++;
      audio.play(run.bag === 5 ? "full" : "gift");
      burst(run.bag === 5 ? "FULL!" : "x" + run.bag, "#fff5ac");
    } else burst("SPACE!", "#fff5ac");
  }
  function update(dt) {
    if (run.freeze > 0) {
      run.freeze -= dt;
      return;
    }
    run.left = Math.max(0, run.left - dt);
    if (!run.left) {
      deliver();
      change("win");
      audio.play("win");
      return;
    }
    const speed = 123 + (60 - run.left) * 1.65;
    distance += dt * speed;
    run.y += (lanes[run.lane] - run.y) * (1 - Math.exp(-19 * dt));
    run.invincible -= dt;
    run.spawn -= dt;
    if (run.spawn <= 0) {
      spawn();
      run.spawn += 0.71 + run.left * 0.006;
    }
    for (const item of run.items) {
      item.x -= speed * dt;
      if (!item.passed && item.x <= playerX + 20) {
        if (Math.abs(lanes[item.lane] - run.y) < 30) collect(item);
        item.passed = true;
      }
    }
    run.items = run.items.filter((item) => item.x > -18);
    run.effects = run.effects.filter((effect) => (effect.age += dt) < 0.85);
    hud();
  }
  function draw() {
    const { c } = art;
    c.save();
    if (mode === "play" && run.freeze > 0)
      c.translate(Math.round(Math.random() * 6 - 3), 2);
    art.scene(time, distance, mode !== "title");
    if (mode === "title") {
      art.title(time);
      art.sleigh(240, 132 + Math.sin(time * 3) * 3, time, 2);
    } else {
      for (const y of lanes) {
        art.box(0, y - 19, 480, 39, "#110e416b");
        for (let x = 0; x < 480; x += 10) art.box(x, y + 20, 5, 1, "#fff5");
      }
      for (const item of run.items)
        art.item(item.type, item.x, lanes[item.lane], time, item.green);
      if (run.invincible > 0) c.globalAlpha = 0.65 + 0.3 * Math.cos(time * 30);
      art.sleigh(playerX, run.y, time, 1, run.shield);
      c.globalAlpha = 1;
      for (const e of run.effects) {
        c.globalAlpha = Math.min(1, (0.85 - e.age) * 4);
        if (e.drop) {
          art.item("gift", e.x - e.age * 70, e.y + 390 * e.age ** 2, time);
          continue;
        }
        for (let i = 0; i < 9; i++)
          art.sparkle(
            e.x + Math.cos(i * 7) * 40 * e.age,
            e.y + Math.sin(i * 7) * 40 * e.age,
            1,
            e.color,
          );
        c.font = "bold 12px monospace";
        c.textAlign = "center";
        c.lineWidth = 3;
        c.strokeStyle = "#241338";
        c.fillStyle = e.color;
        const y = Math.round(e.y - 12 - 27 * e.age);
        c.strokeText(e.label, e.x, y);
        c.fillText(e.label, e.x, y);
      }
    }
    c.restore();
    art.show();
  }
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (mode !== "pause") {
      time += dt;
      if (mode === "play") update(dt);
      else if (mode === "title") distance += dt * 15;
      audio.tick();
    }
    draw();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
