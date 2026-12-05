/* ===== EDIT THIS: all invitation content lives here ===== */
const C = {
  bride: "Priyanka",
  groom: "Pushpraj",
  guest: "Yadav Family",
  date: "2027-03-09" /* Vivaah day, YYYY-MM-DD */,
  groomCard: {
    name: "Pushpraj Yadav",
    rel: "Son of",
    p: ["Shri Ashok Yadav", "Smt. Pushpa Yadav"],
    g: ["Late Shri Girdhari Yadav", "Late Smt. Moti Devi"],
    gl: "Grandson of",
  },
  brideCard: {
    name: "Priyanka Yadav",
    rel: "Daughter of",
    p: ["Shri Janardan Singh Yadav", "Late Smt. Shanti Devi"],
    g: ["Late Shri Hanuman Singh Yadav", "Smt. Ramawati Devi"],
    gl: "Granddaughter of",
  },
  compliments: [
    "Shri Shivkumar & Smt Rinku (Chacha-Chachi)",
    "Shri Sudarshan  & Smt Anju (Chacha-Chachi)",
    "Smt. Preeti & Shri Awadh Bihari (Bua-fufa)",
  ],
  note: "We can’t wait to celebrate this special day with you. Thank you for being part of our journey.",
  ceremonies: [
    {
      n: "Mehendi",
      e: "🌿",
      img: "media/mehendi.webp",
      off: -1,
      t: "11:00",
      v: "Yadav Residence, Ghazipur",
    },
    {
      n: "Haldi",
      e: "🌼",
      img: "media/haldi.webp",
      off: -1,
      t: "16:00",
      v: "Yadav Residence, Ghazipur",
    },
    {
      n: "Sangeet",
      e: "🎶",
      img: "media/sangeet.webp",
      off: -1,
      t: "19:30",
      v: "The Grand Palace, Jaipur",
    },
    {
      n: "Vivaah",
      e: "🔥",
      img: "media/vivaah.webp",
      off: 0,
      t: "20:00",
      v: "Yadav Residence, Ghazipur",
    },
    {
      n: "Reception",
      e: "🥂",
      img: "media/reception.webp",
      off: 1,
      t: "20:00",
      v: "Yadav Residence, Ghazipur",
    },
  ],
  gallery: [
    ["p", "#howitstarted", "media/img1.jpeg"],
    ["l", "#adventures","media/img2.jpeg"],
    [
      "s",
      "Some stories begin with grand gestures. Ours started with a simple conversation.",
    ],
    ["p", "#thelittlethings", "media/img3.jpeg"],
    ["l", "#everyday", "media/img4.jpeg"],
    [
      "s",
      "Life’s best moments were the ones we shared together.",
    ],
   
  ],
};
/* ========================================================= */
const $ = (s) => document.querySelector(s),
  R = (a, b) => a + Math.random() * (b - a);
const M = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const D = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const W = new Date(C.date + "T12:00:00");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/* names */
$("#guest").textContent = C.guest;
$("#names").innerHTML = [...[C.bride].map((w) => w), "&", C.groom]
  .map((w, i) =>
    w === "&"
      ? '<span class="amp">&amp;</span>'
      : "<span>" +
        [...w]
          .map(
            (c, j) =>
              `<span style="transition-delay:${0.15 + i * 0.3 + j * 0.06}s">${c}</span>`,
          )
          .join("") +
        "</span>",
  )
  .join(" ");
document
  .querySelectorAll("#names>span:not(.amp)")
  .forEach((s) => (s.style.opacity = 1));

/* gate */
const gate = $("#gate"),
  hv = $("#hv");
hv.play && hv.play().catch(() => {});
$(".en").textContent = C.guest;

/* music */
const bgm = $("#bgm"), mb = $("#musicBtn");
const ICON = {
  on:  '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/><path d="M16 8a5 5 0 010 8M19 5a9 9 0 010 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  off: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
};
bgm.volume = 0.6;
const paint = () => {
  mb.innerHTML = bgm.muted ? ICON.off : ICON.on;
  mb.setAttribute("aria-label", bgm.muted ? "Unmute music" : "Mute music");
};
paint();
mb.addEventListener("click", () => {
  bgm.muted = !bgm.muted;
  if (!bgm.muted && bgm.paused) bgm.play().catch(() => {});
  paint();
});



function openGate() {
  if (gate.classList.contains("open")) return;
  gate.classList.add("open");
  bgm.play().catch(() => {});
  document.body.classList.add("opened");
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
    hv.play().catch(() => {});
  setTimeout(() => {
    gate.remove();
    document.body.classList.remove("locked");
    $("#names").focus({ preventScroll: true });
  }, 1900);
}
gate.addEventListener("click", openGate);
gate.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openGate();
  }
});
$("#names").tabIndex = -1;

/* scroll cards */
const rods =
  '<div class="rod"><img src="media/knob-left%201.svg" alt="" draggable="false"><i></i><img src="media/knob%203.svg" alt="" draggable="false"></div>';
const scroll = (inner, id) =>
  `<article class="scroll" ${id ? `id="${id}"` : ""}>${rods}<div class="win"><div class="sheet"><div>${inner}<p class="orn"><img src="media/star.svg" alt=""><img src="media/star.svg" alt=""><img src="media/star.svg" alt=""></p></div></div></div>${rods}</article>`;
const fam = (f) =>
  `<h2>${esc(f.name)}</h2><p><span class="rel">${f.rel}</span><span class="elder">${esc(f.p[0])}</span><span class="rel">&amp;</span><span class="elder">${esc(f.p[1])}</span></p><p><span class="rel">${f.gl}</span><span class="elder">${esc(f.g[0])}</span><span class="rel">&amp;</span><span class="elder">${esc(f.g[1])}</span></p>`;
$("#families").innerHTML = scroll(fam(C.groomCard)) + scroll(fam(C.brideCard));
$("#closing").innerHTML =
  scroll(
    `<h2>With Best Compliments From</h2>` +
      C.compliments
        .map((l) => `<p class="elder" style="margin:8px 0 1px 0">${esc(l)}</p>`)
        .join(""),
  ) +
  scroll(
    `<h2>A Note From Us</h2><p class="elder" style="font-style:italic;line-height:1.5">${esc(C.note)}</p>`,
  );
// guest name from query string
const raw = new URLSearchParams(location.search).get("g");
if (raw) {
  const name = raw
    .replace(/[-_+]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 3)
    .join(" ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .slice(0, 40);
  if (name) {
    $("#guest").textContent = name;
    $(".en").textContent = name;
  }
}

/* date reveal */
const fmt = (o) => {
  const d = new Date(W);
  d.setDate(d.getDate() + o);
  return d;
};
function build(el, vals, end) {
  el.innerHTML = vals.map((v) => `<b>${v}</b>`).join("");
  el.style.transform = "translateY(0)";
  requestAnimationFrame(() =>
    requestAnimationFrame(
      () =>
        (el.style.transform = `translateY(calc(-1 * var(--h) * ${vals.length - 1}))`),
    ),
  );
}
$("#reveal").onclick = () => {
  const day = W.getDate(),
    mon = W.getMonth(),
    yr = W.getFullYear();
  const seq = (n, max, end, off) => {
    const a = [];
    for (let i = 0; i < n; i++) a.push(((i * 7 + 3) % max) + off);
    a.push(end);
    return a;
  };
  const dayv = seq(22, 31, day, 1),
    monv = seq(16, 12, M[mon].slice(0, 3), 0).map((v, i, a) =>
      i === a.length - 1 ? v : M[v].slice(0, 3),
    ),
    yv = [];
  for (let i = yr - 9; i <= yr; i++) yv.push(i);
  document.querySelectorAll("[data-d]").forEach((el, i) => {
    el.style.transitionDuration = 3 + i * 0.6 + "s";
    build(el, [dayv, monv, yv][i]);
  });
  $("#said").textContent = `${D[W.getDay()]}, ${day} ${M[mon]} ${yr}`;
  setTimeout(() => $("#said").classList.add("in"), 50);
  $("#date").classList.add("done");
};

/* gallery */
$("#track").innerHTML = C.gallery
  .map(([k, t, img], i) => {
    const hang = [118, 150, 86, 132, 100, 120, 150, 92][i % 8],
      d = `-${(i * 1.3).toFixed(1)}s`;
    const inner =
      k === "s"
        ? `<div class="mat">${esc(t)}</div>`
        : `<figure class="mat"><div class="ph">${img ? `<img src="${img}" alt="${esc(t)}" loading="lazy" draggable="false">` : "Your photo here"}</div><figcaption class="cap">${esc(t)}</figcaption></figure>`;
    return `<div class="frame ${k === "l" ? "land" : k === "s" ? "story" : ""}" style="--hang:${hang}px;--d:${d}"><div class="fbody">${inner}</div></div>`;
  })
  .join("");
const gs = $("#gscroll");
let down = false,
  sx = 0,
  sl = 0;
gs.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "mouse") {
    down = true;
    sx = e.clientX;
    sl = gs.scrollLeft;
    gs.style.cursor = "grabbing";
  }
});
addEventListener("pointerup", () => {
  down = false;
  gs.style.cursor = "";
});
addEventListener("pointermove", (e) => {
  if (down) gs.scrollLeft = sl - (e.clientX - sx);
});
gs.addEventListener(
  "scroll",
  () => {
    $("#hint").style.opacity = 0;
  },
  { once: true, passive: true },
);

/* ceremonies */
$("#cers").innerHTML = C.ceremonies
  .map((c) => {
    const d = fmt(c.off),
      [h, m] = c.t.split(":"),
      hh = +h % 12 || 12;
    const q = encodeURIComponent(c.v);
    return `<article class="arch rv">${c.img ? `<img class="art" src="${c.img}" alt="" loading="lazy">` : `<span class="art" aria-hidden="true">${c.e}</span>`}<h3>${c.n}</h3><p class="when">${D[d.getDay()]}, ${d.getDate()} ${M[d.getMonth()].slice(0, 3)} ${d.getFullYear()} · ${hh}:${m} ${+h < 12 ? "AM" : "PM"}</p><p class="where">${c.v}</p><a href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">VIEW MAP</a></article>`;
  })
  .join("");

/* social row: instagram, venue map, calendar file */
C.instagram = "https://www.instagram.com/";
$("#bIg").onclick = () => open(C.instagram, "_blank", "noopener");
$("#bLoc").onclick = () =>
  open(
    "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(
        (C.ceremonies.find((c) => c.n === "Vivaah") || C.ceremonies[0]).v,
      ),
    "_blank",
    "noopener",
  );
const p2 = (n) => String(n).padStart(2, "0");
const ev = (c) => {
  const d = fmt(c.off),
    [h, m] = c.t.split(":"),
    ds = `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}`;
  return `BEGIN:VEVENT\nUID:${c.n.replace(/\W/g, "")}@royale\nDTSTAMP:20260101T000000Z\nDTSTART:${ds}T${h}${m}00\nDTEND:${ds}T${p2(Math.min(23, +h + 3))}${m}00\nSUMMARY:${c.n} - ${C.bride} & ${C.groom}\nLOCATION:${c.v}\nEND:VEVENT`;
};
$("#bCal").onclick = () => {
  const t = (
      "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Royale//EN\n" +
      C.ceremonies.map(ev).join("\n") +
      "\nEND:VCALENDAR"
    ).replace(/\n/g, "\r\n"),
    a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([t], { type: "text/calendar" }));
  a.download = "wedding.ics";
  a.click();
};

/* reveal on scroll */
const io = new IntersectionObserver(
  (es) =>
    es.forEach((x) => {
      if (x.isIntersecting) {
        x.target.classList.add("in");
        io.unobserve(x.target);
      }
    }),
  { threshold: 0.25 },
);
document.querySelectorAll(".rv,.scroll").forEach((el, i) => {
  el.style.transitionDelay = el.classList.contains("arch")
    ? (i % 3) * 0.12 + "s"
    : "";
  io.observe(el);
});
