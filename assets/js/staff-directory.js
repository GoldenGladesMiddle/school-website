(function () {
  // Match the site's own primary button colors so the directory uses the school colors.
  const pb = document.querySelector(".btn-primary");
  if (pb) { const c = getComputedStyle(pb); const r = document.documentElement.style; r.setProperty("--sd-accent", c.backgroundColor); r.setProperty("--sd-on-accent", c.color); }
  const data = window.GGM_STAFF, cfg = window.GGM_FORM;
  const root = document.getElementById("staffDirectory");
  const dlg = document.getElementById("staffModal");
  if (!root || !dlg) return;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const full = p => [p.prefix, p.name].filter(Boolean).join(" ");
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4.5 2 4.5 4.5"/></svg>';
  const label = p => full(p) || p.role;
  const heads = {};
  const fill = (box, url) => { const i = el("img"); i.alt = box.dataset.alt || ""; i.src = url; i.onerror = () => { box.innerHTML = ICON; }; box.replaceChildren(i); };
  const avatar = (p, cls) => {
    const box = el("div", cls); box.innerHTML = ICON; box.dataset.alt = label(p);
    if (p.robloxId) { box.dataset.rid = p.robloxId; if (heads[p.robloxId]) fill(box, heads[p.robloxId]); }
    return box;
  };

  data.departments.forEach(d => {
    const sec = el("div", "sd-group");
    const head = el("div", "sd-head"); head.append(el("h2", null, d.name), el("span", null, d.people.length + " staff"));
    const grid = el("div", "sd-grid");
    d.people.forEach(p => {
      const named = !!full(p);
      const card = el(named ? "button" : "div", named ? "sd-card" : "sd-card sd-card-static"); if (named) card.type = "button";
      const info = el("div"); if (full(p)) info.append(el("h3", null, full(p))); info.append(el("span", "sd-role", p.role));
      card.append(avatar(p, "sd-avatar"), info);
      if (named) card.addEventListener("click", () => open(p));
      grid.append(card);
    });
    sec.append(head, grid); root.append(sec);
  });

  const ids = [...new Set(data.departments.flatMap(d => d.people).map(p => String(p.robloxId || "")).filter(Boolean))];
  if (ids.length) (async () => {
    for (const base of ["https://thumbnails.roblox.com", "https://thumbnails.roproxy.com"]) {
      try {
        const r = await fetch(base + "/v1/users/avatar-headshot?userIds=" + ids.join(",") + "&size=150x150&format=Png&isCircular=false");
        if (!r.ok) continue;
        ((await r.json()).data || []).forEach(x => { if (x.imageUrl) heads[x.targetId] = x.imageUrl; });
        if (Object.keys(heads).length) break;
      } catch (_) {}
    }
    document.querySelectorAll("[data-rid]").forEach(b => { if (heads[b.dataset.rid]) fill(b, heads[b.dataset.rid]); });
  })();

  const form = dlg.querySelector("form"), status = dlg.querySelector(".sd-status"), send = form.querySelector("button[type=submit]");
  let current = null;

  function open(p) {
    current = p; status.textContent = ""; status.className = "sd-status"; form.reset();
    const slot = dlg.querySelector(".sd-profile"); slot.replaceChildren(avatar(p, "sd-avatar sd-avatar-lg")); if (full(p)) slot.append(el("h3", null, full(p))); slot.append(el("span", "sd-role", p.role));
    const pills = el("div", "sd-pills");
    pills.append(el("span", "sd-pill", "Room " + p.room), el("span", "sd-pill sd-pill-ext", "Ext. " + p.ext));
    slot.append(pills);
    dlg.querySelector(".sd-to").textContent = "Send a message to " + label(p);
    dlg.showModal();
  }
  dlg.querySelector(".sd-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    send.disabled = true; status.className = "sd-status"; status.textContent = "Sending…";
    try {
      const res = await fetch(cfg.endpoint, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, staffName: label(current), staffRole: current.role, room: current.room, ext: current.ext, discordId: current.discordId }) });
      if (!res.ok) throw new Error();
      status.className = "sd-status sd-ok"; status.textContent = "Sent! " + label(current) + " has been notified and will reach out.";
      form.reset();
    } catch (_) { status.className = "sd-status sd-err"; status.textContent = "Couldn't send. Please try again in a moment."; }
    send.disabled = false;
  });
})();
