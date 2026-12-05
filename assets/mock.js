// Phone mock: every 8 seconds a new telemetry row slides in, as in the app's home screen.
// Configure it on the .phone element: data-locale ("en-US" or "ja-JP") and data-next (the countdown label).
// The FAB stops and restarts sending; it reads its labels from data-stop and data-start.
// With reduced motion, the mock shows the rows but sends nothing new until the FAB is pressed.
(() => {
  const phone = document.querySelector(".phone");
  if (!phone) return;
  const { locale, next: nextLabel } = phone.dataset;
  const $ = sel => phone.querySelector(sel);
  const log = $(".log"), clock = $(".clock"), date = $(".date"), fab = $(".fab"), countdown = $(".fab-countdown");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Material Symbols paths
  const ICONS = {
    "category": "m289-572 167-267q5-7 11-10.5t14-3.5q8 0 14 3.5t11 10.5l167 267q5 8 4.5 16t-4.5 15q-4 7-10.6 11t-15.4 4H315q-8.91 0-15.6-4.13-6.69-4.12-10.4-10.87-4-7-4.5-15t4.5-16ZM706-80q-74 0-124-50t-50-124q0-74 50-124t124-50q74 0 124 50t50 124q0 74-50 124T706-80Zm-586-55v-244q0-12.75 8.63-21.38Q137.25-409 150-409h244q12.75 0 21.38 8.62Q424-391.75 424-379v244q0 12.75-8.62 21.37Q406.75-105 394-105H150q-12.75 0-21.37-8.63Q120-122.25 120-135Zm586.08-5Q754-140 787-173.08q33-33.09 33-81Q820-302 786.92-335q-33.09-33-81-33Q658-368 625-334.92q-33 33.09-33 81Q592-206 625.08-173q33.09 33 81 33ZM180-165h184v-184H180v184Zm189-421h224L481-767 369-586Zm112 0ZM364-349Zm342 95Z",
    "info": "M483.18-280q12.82 0 21.32-8.63 8.5-8.62 8.5-21.37v-180q0-12.75-8.68-21.38-8.67-8.62-21.5-8.62-12.82 0-21.32 8.62-8.5 8.63-8.5 21.38v180q0 12.75 8.68 21.37 8.67 8.63 21.5 8.63Zm-3.2-314q14.02 0 23.52-9.2T513-626q0-14.45-9.48-24.22-9.48-9.78-23.5-9.78t-23.52 9.78Q447-640.45 447-626q0 13.6 9.48 22.8 9.48 9.2 23.5 9.2Zm.29 514q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Zm.23-60Q622-140 721-239.5t99-241Q820-622 721.19-721T480-820q-141 0-240.5 98.81T140-480q0 141 99.5 240.5t241 99.5Zm-.5-340Z",
    "keyboard_arrow_up": "M480-554 304-378q-9 9-21 8.5t-21-9.5q-9-9-9-21.5t9-21.5l197-197q9-9 21-9t21 9l198 198q9 9 9 21t-9 21q-9 9-21.5 9t-21.5-9L480-554Z",
    "battery_horiz_075-fill": "M174-280q-12.75 0-21.37-8.63Q144-297.25 144-310v-90h-34q-12.75 0-21.37-8.63Q80-417.25 80-430v-100q0-12.75 8.63-21.38Q97.25-560 110-560h34v-90q0-12.75 8.63-21.38Q161.25-680 174-680h676q12.75 0 21.38 8.62Q880-662.75 880-650v340q0 12.75-8.62 21.37Q862.75-280 850-280H174Zm30-60h176v-280H204v280Z",
    "location_on-fill": "M479.75-100q-10.75 0-21.25-3.5T440-115q-42-38-91-87.5T258-309q-42-57-70-119t-28-124q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 62-28 124t-70 119q-42 57-91 106.5T520-115q-8 8-18.75 11.5t-21.5 3.5Zm.34-390q28.91 0 49.41-20.59 20.5-20.59 20.5-49.5t-20.59-49.41q-20.59-20.5-49.5-20.5t-49.41 20.59q-20.5 20.59-20.5 49.5t20.59 49.41q20.59 20.5 49.5 20.5Z",
    "screen_rotation": "M516-191 191-516q-18-20-18-46t18-46l166-165q18-20 44.99-20 26.99 0 47.01 20l325 325q19 19 19 46t-19 46L608-191q-18 20-44.99 20-26.99 0-47.01-20Zm46-39 172-172-331-332-172 172 331 332Zm-79-252Zm47-410 107 107q9 9 9 21t-9 21q-9 9-21.5 9t-21.5-9L419-917q-11-11-6-24t18.71-16q11.29-2 23.29-2.5t23-.5q100 0 187.5 38t153 103.5Q884-753 922-665.5T960-478q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37 0-80-28-151.5T794.5-757Q745-813 677-848.5T530-892ZM433-66 324-175q-9-9-8.5-21t9.5-21q9-9 21.5-9t21.5 9L540-45q11 11 6 25.5T526-2q-12.44 2-24 2.5T478 1q-98.51 0-185.58-37.5-87.07-37.5-152.24-103Q75-205 37.5-292.18T0-478q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62Q60-490.75 60-478q0 80 28.5 151.5t78.5 127Q217-144 285.5-109T433-66Z",
    "device_thermostat": "M480-80q-83 0-141.5-58.5T280-280q0-51 23-96t68-67v-328q0-45.42 31.79-77.21Q434.58-880 480-880q45.42 0 77.21 31.79Q589-816.42 589-771v328q45 22 68 67t23 96q0 83-58.5 141.5T480-80Zm-49-435h98v-53h-49v-39h49v-87h-49v-38.5h49V-771q0-20.83-14.12-34.91-14.13-14.09-35-14.09Q459-820 445-805.91q-14 14.08-14 34.91v256Z"
  };
  const icon = (name, cls = "icon") => `<svg class="${cls}" viewBox="0 -960 960 960" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;

  const pad = v => String(v).padStart(2, "0");
  const dateText = d => locale === "ja-JP"
    ? `${d.getMonth() + 1} 月 ${d.getDate()} 日 (${"日月火水木金土"[d.getDay()]})`
    : d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

  // A random use case for the whole session, and sensor values that drift a little per row
  const CATEGORIES = ["Cold Chain", "Fleet Tracking", "Smart Ag", "Env. Compliance", "Utility Metering", "Site Survey"];
  const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
  let lat = 35.6586, lon = 139.7454, battery = 100, temp = 25, count = 0;

  const STEP = 8000, MAX_ROWS = 13;
  const addRow = (at, animate) => {
    count++;
    lat += (Math.random() - .5) * .0004;
    lon += (Math.random() - .5) * .0004;
    temp = Math.round((temp + (Math.random() - .5) * .6) * 10) / 10;
    if (count % 5 === 0 && battery > 1) battery--;
    const d = new Date(at);
    const ax = Math.round((Math.random() - .5) * 40), ay = 950 + Math.round(Math.random() * 40), az = 240 + Math.round(Math.random() * 20);
    const row = document.createElement("div");
    row.className = "row open" + (animate ? " new" : "");
    row.innerHTML =
      `<div class="row-head"><div><div class="row-time">${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}</div>` +
      `<div class="row-meta"><span class="meta-item">${icon("category")}<span class="meta-text">${category}</span></span>` +
      `<span class="meta-item">${icon("info")}<span class="meta-text">application/json</span></span></div></div>` +
      `${icon("keyboard_arrow_up", "icon chevron")}</div>` +
      `<div class="row-values"><div>${icon("battery_horiz_075-fill")}<span>${battery}</span></div>` +
      `<div>${icon("location_on-fill")}<span>${lat.toFixed(4)}</span><span>${lon.toFixed(4)}</span></div>` +
      `<div>${icon("screen_rotation")}<span>${ax}</span><span>${ay}</span><span>${az}</span></div>` +
      `<div>${icon("device_thermostat")}<span>${temp}</span></div></div>`;
    for (const r of log.children) r.classList.remove("open");
    log.prepend(row);
    if (animate) requestAnimationFrame(() => requestAnimationFrame(() => row.classList.remove("new")));
    while (log.children.length > MAX_ROWS) log.lastChild.remove();
  };

  // Rows are tied to wall-clock time, so the log catches up after the tab was hidden
  let sending = true, nextAt = Date.now() + STEP;
  for (let i = 9; i >= 0; i--) addRow(nextAt - STEP * (i + 1), false);

  const sync = () => {
    const now = Date.now(), n = new Date(now);
    clock.textContent = `${n.getHours()}:${pad(n.getMinutes())}`;
    date.textContent = dateText(n);
    if (!sending || still) return;
    if (nextAt - now > STEP) nextAt = now + STEP;
    if (now >= nextAt) {
      const due = Math.floor((now - nextAt) / STEP) + 1;
      for (let i = Math.max(0, due - MAX_ROWS); i < due; i++) addRow(nextAt + STEP * i, due === 1);
      nextAt += STEP * due;
    }
    countdown.textContent = `${nextLabel} 00:0${Math.ceil((nextAt - now) / 1000)}`;
  };
  sync();
  setInterval(sync, 250);
  document.addEventListener("visibilitychange", sync);
  addEventListener("pageshow", sync);

  fab.addEventListener("click", () => {
    sending = !sending;
    fab.classList.toggle("idle", !sending);
    fab.setAttribute("aria-label", sending ? fab.dataset.stop : fab.dataset.start);
    if (sending) {
      const now = Date.now();
      addRow(now, true);
      nextAt = now + STEP;
    }
    sync();
  });
})();
