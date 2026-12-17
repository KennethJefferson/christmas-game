window.Sleigh = {};
(() => {
  const buffer = document.createElement("canvas"),
    c = buffer.getContext("2d");
  const screen = document.querySelector("canvas"),
    output = screen.getContext("2d");
  let w, h;
  function resize() {
    const scale = Math.min(innerWidth / 480, innerHeight / 270);
    w = buffer.width = Math.ceil(innerWidth / scale);
    h = buffer.height = Math.ceil(innerHeight / scale);
    screen.width = innerWidth * devicePixelRatio;
    screen.height = innerHeight * devicePixelRatio;
    output.imageSmoothingEnabled = false;
    c.translate(Math.floor((w - 480) / 2), Math.floor((h - 270) / 2));
  }
  resize();
  addEventListener("resize", resize);
  function box(x, y, width, height, color) {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), width, height);
  }
  function disk(x, y, r, color) {
    for (let i = -r; i <= r; i++) {
      const a = Math.round(Math.sqrt(r * r - i * i));
      box(x - a, y + i, 2 * a + 1, 1, color);
    }
  }
  const gold = "#ffda56",
    cream = "#fff6d9",
    ink = "#211639",
    red = "#ff4657",
    snow = "#defaff";
  function sparkle(x, y, r, color = cream) {
    box(x - r, y, 2 * r + 1, 1, color);
    box(x, y - r, 1, 2 * r + 1, color);
    if (r > 2) box(x - 1, y - 1, 3, 3, color);
  }
  const letters = {
    S: ["011111", "110000", "110000", "011110", "000011", "000011", "111110"],
    L: ["11000", "11000", "11000", "11000", "11000", "11000", "11111"],
    E: ["11111", "11000", "11000", "11110", "11000", "11000", "11111"],
    I: ["1111", "0110", "0110", "0110", "0110", "0110", "1111"],
    G: ["011111", "110000", "110000", "110111", "110011", "110011", "011111"],
    H: ["110011", "110011", "110011", "111111", "110011", "110011", "110011"],
    F: ["11111", "11000", "11000", "11110", "11000", "11000", "11000"],
    T: ["111111", "111111", "001100", "001100", "001100", "001100", "001100"],
  };
  function word(str, y, size, color, shade) {
    const cells = [];
    let x =
      240 -
      ((Array.from(str).reduce((sum, l) => sum + letters[l][0].length + 1, 0) -
        1) *
        size) /
        2;
    for (const l of str) {
      letters[l].forEach((row, j) =>
        Array.from(row).forEach((v, i) => {
          if (v === "1") cells.push([x + i * size, y + j * size]);
        }),
      );
      x += (letters[l][0].length + 1) * size;
    }
    for (const [offset, pad, fill] of [
      [5, 3, ink],
      [0, 3, ink],
      [4, 1, shade],
      [0, 0, color],
    ]) {
      for (const [a, b] of cells)
        box(a - pad, b + offset - pad, size + pad * 2, size + pad * 2, fill);
    }
    for (const [a, b] of cells) {
      if (!cells.some(([u, v]) => u === a && v === b - size))
        box(a, b, size, 1, "#ffffffad");
      if (!cells.some(([u, v]) => u === a && v === b + size))
        box(a, b + size - 2, size, 2, "#ad285435");
    }
  }
  function title(t) {
    word("SLEIGH", 14, 6, cream, "#dc935d");
    word("SHIFT", 63, 6, red, "#a12a53");
    for (const side of [-1, 1]) {
      for (let j = 0; j < 3; j++)
        box(
          240 + side * (118 + j * 5) - 9 + j * 2,
          78 + j * 6,
          19 - j * 4,
          3,
          gold,
        );
      sparkle(240 + side * 134, 42, 4 + Math.round(Math.sin(t * 4)), gold);
      sparkle(240 + side * 144, 31, 2);
    }
  }
  const palette = {
    k: ink,
    r: red,
    d: "#b71f45",
    w: cream,
    b: "#89bcdf",
    y: gold,
    o: "#dc7434",
    p: "#ffb080",
    t: "#b55b38",
    a: "#ef9944",
    g: "#43f1b9",
    v: "#137985",
    s: "#636285",
  };
  function sprite(rows, x, y, n = 1) {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++)
        if (palette[row[i]]) box(x + i * n, y + j * n, n, n, palette[row[i]]);
    });
  }
  const santa = [
    "........rrrrr..........",
    "......rrrwwwww.........",
    ".....w..wppkpp.........",
    ".......wwppppr.........",
    "...oo..wwwwww..........",
    "..yyyy..rwwww..........",
    ".yyooyy.rrrrwwkk.......",
    ".yoooyy.rrrrrrrr..yyy..",
    "yyyoyyy.rrkkkykk..y.y..",
    "rrrrrrrrrrrrrrrrrry....",
    ".rddddddddddddddrr.....",
    "..rrryyyrrrrrrrrr......",
    "....y........y.....y...",
    "..yyyyyyyyyyyyyyyyy....",
  ];
  const deer = [
    "...........t..t.....",
    "..........t.t.t.t...",
    "...........ttttt....",
    ".........aa.tt......",
    "..........aaaakaa.rr",
    "...........aaaaaaar.",
    "..........ay.www....",
    "ww.......aryy.......",
    ".aaaaaaaaat.........",
    "..aawaaaat..........",
    "..ttwwttt...........",
  ];
  function line(x, y, u, v, color, n = 1) {
    const steps = Math.max(Math.abs(u - x), Math.abs(v - y), 1);
    for (let i = 0; i <= steps; i++)
      box(x + ((u - x) * i) / steps, y + ((v - y) * i) / steps, n, n, color);
  }
  function sleigh(x, y, t, n, shield) {
    c.save();
    c.translate(Math.round(x), Math.round(y));
    c.scale(n, n);
    if (shield) {
      disk(0, 0, 30, "#70fff947");
      sparkle(0, -25, 3);
    }
    for (let i = 0; i < 17; i++) {
      const d = (i * 19 + t * 45) % 52;
      box(-24 - d, 4 + Math.sin(i * 16) * d * 0.15, 2, 1, i % 2 ? gold : cream);
    }
    const kick = Math.round(Math.sin(t * 10) * 3);
    line(-6, 1, 16, -2, gold);
    for (let j = 0; j < 4; j++) {
      const a = j < 2 ? 8 : 15,
        b = a + (j < 2 ? -4 : 4) + (j % 2 ? kick : -kick);
      line(a, 1, b, 6, "#d67937", 2);
      box(b, 7, 2, 2, ink);
    }
    sprite(deer, 5, -9);
    sprite(santa, -24, -6);
    sparkle(24, -5, 2, "#ff4c49");
    box(24, -5, 1, 1, cream);
    c.restore();
  }
  const gift = [
    "..yy..yy..",
    "..yoyyoy..",
    "rrrryyrrrr",
    "rrrryyrrrr",
    "ddddyydddd",
    ".rrryyrrr.",
    ".rrryyrrr.",
    ".rrryyrrr.",
    ".dddyyddd.",
  ];
  const coal = [
    "...kkkk...",
    "..kssssk..",
    ".kskkkkkk.",
    "kskkkkkkkk",
    "kkwkkkkwkk",
    "kkrwkkwrkk",
    "kkkkkkkkkk",
    ".kkkrrkkk.",
    "..kkkkkk..",
  ];
  const star = [
    "....yy....",
    "....yy....",
    "...ywwy...",
    "yyywwyyyyy",
    ".yyyyyyyy.",
    "..yykkyy..",
    "..yyyyyy..",
    ".yyy..yyy.",
    ".yy....yy.",
  ];
  function item(type, x, y, t, green = false) {
    const danger = type === "coal";
    disk(x, y, 13, danger ? "#ff40603d" : "#ffdc6126");
    sprite(danger ? coal : type === "star" ? star : gift, x - 10, y - 9, 2);
    if (green && type === "gift") {
      for (const j of [2, 3, 4, 5, 6, 7, 8])
        for (const i of [0, 1, 2, 3, 6, 7, 8, 9])
          if (gift[j][i] !== ".")
            box(
              x - 10 + i * 2,
              y - 9 + j * 2,
              2,
              2,
              j === 4 || j === 8 ? palette.v : palette.g,
            );
    }
    if (!danger) sparkle(x + 10, y - 8, 2 + Math.round(Math.sin(t * 6)), gold);
  }
  const trees = new Map();
  function pine(x, y, r, dark) {
    const key = dark ? -r : r;
    if (!trees.has(key)) {
      const tree = document.createElement("canvas");
      tree.width = r;
      tree.height = r + 6;
      const brush = tree.getContext("2d");
      const x = Math.floor(r / 2),
        y = r;
      function box(x, y, width, height, color) {
        brush.fillStyle = color;
        brush.fillRect(x, Math.round(y), width, height);
      }
      const color = dark ? "#111533" : "#292453";
      box(x - 2, y - r, 5, r, color);
      for (let j = 0; j < 4; j++) {
        const width = Math.round(r * (0.12 + 0.045 * j));
        for (let i = 0; i <= width; i++) {
          box(x - i, y - r + j * r * 0.175 + i * 2, 2 * i + 1, 3, color);
          if (i < width * 0.66)
            box(
              x - i,
              y - r + j * r * 0.175 + i * 2,
              2 * i + 1,
              2,
              dark ? "#66589a" : "#9784c2",
            );
        }
      }
      trees.set(key, tree);
    }
    c.drawImage(
      trees.get(key),
      Math.round(x) - Math.floor(r / 2),
      Math.round(y) - r,
    );
  }
  function house(x, y, k) {
    box(x - 15, y, 31, 65, ["#733753", "#423665", "#294068"][k % 3]);
    box(x + 7, y - 15, 5, 15, ink);
    box(x + 6, y - 16, 7, 2, snow);
    for (let i = 0; i < 18; i++) {
      box(x - i, y - 15 + i, 2 * i + 1, 4, "#362046");
      box(x - i, y - 18 + i, 2 * i + 1, 4, "#afacf2");
      box(x - i, y - 19 + i, 2 * i + 1, 3, snow);
    }
    for (let j = -1; j <= 1; j++) {
      box(x + j * 10 - 3, y + 8, 7, 10, ink);
      for (let a of [-2, 1])
        for (let b of [9, 13])
          box(x + j * 10 + a, y + b, 2, 3, b === 9 ? cream : "#ffad41");
    }
    for (let i = -15; i <= 15; i += 5)
      box(x + i, y + 4, 2, 2, [red, gold, "#56ffda"][(i + 15 + k) % 3]);
    box(x - 16, y + 20, 33, 3, snow);
  }
  const flakes = Array.from({ length: 230 }, () => [
    Math.random(),
    Math.random(),
    Math.random(),
  ]);
  function scene(t, distance, playing) {
    const left = 240 - w / 2,
      top = 135 - h / 2;
    const sky = c.createLinearGradient(0, 0, 0, 230);
    ["#101337", "#252469", "#704393", "#ef7694", "#ffc483"].forEach(
      (color, i) => sky.addColorStop(i / 4, color),
    );
    box(left, top, w + 1, h + 1, sky);
    const moon = 393;
    for (let r = 34; r >= 22; r -= 6) disk(moon, 46, r, "#ffd99612");
    disk(moon, 46, 17, "#ffe49b");
    disk(moon + 1, 45, 16, cream);
    for (const [a, b, z] of flakes) {
      if (b < 0.66 && z > 0.65)
        sparkle(
          left + a * w,
          top + b * h,
          Math.round(1 + Math.sin(t * 2 + a * 70)),
          "#ffffdf",
        );
    }
    for (let layer = 0; layer < 2; layer++) {
      for (let i = 0; i < w + 2; i += 2) {
        const phase = i + distance * (0.06 + layer * 0.05);
        const y =
          182 +
          layer * 20 +
          Math.abs((phase % 100) - 50) * 0.44 +
          Math.sin(phase * 0.041) * 12;
        box(left + i, y, 2, 85, layer ? "#493673" : "#9c699d");
        if (!layer)
          box(
            left + i,
            y,
            2,
            4 + Math.round(Math.sin(phase * 0.4) * 3),
            "#edb6ce",
          );
      }
    }
    box(left, 222, w + 1, h, "#33315e");
    function repeat(step, speed, draw) {
      const offset = distance * speed;
      for (
        let i = Math.floor((left + offset - 40) / step);
        i * step < left + w + offset + 40;
        i++
      )
        draw(i * step - offset, i + 10000);
    }
    repeat(14, 0.16, (x, i) => pine(x, 231, 28 + ((i * 17) % 31), false));
    repeat(41, 0.24, (x, i) => house(x, 211 + ((i * 19) % 21), i));
    box(left, 251, w + 1, h, "#7775b6");
    repeat(19, 0.38, (x, i) => pine(x, 274, 35 + ((i * 17) % 29), true));
    if (!playing)
      for (let side of [-1, 1])
        for (let i = 0; i < 4; i++)
          pine(240 + side * (165 + i * 24), 285, 86 + i * 29, true);
    for (const [a, b, z] of flakes) {
      const x =
        left +
        ((((a * w - distance * (0.1 + z * 0.3) + Math.sin(t + a * 32) * 5) %
          w) +
          w) %
          w);
      box(
        x,
        top + ((b * h + t * (5 + z * 16)) % h),
        z > 0.86 ? 2 : 1,
        z > 0.86 ? 2 : 1,
        z > 0.5 ? "#ffffffbc" : "#ffffff66",
      );
    }
  }
  Sleigh.art = {
    scene,
    title,
    item,
    sleigh,
    box,
    sparkle,
    c,
    show() {
      output.drawImage(buffer, 0, 0, screen.width, screen.height);
    },
  };
})();
