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
  const initials = p => p.name.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const avatar = (p, cls) => {
    const box = el("div", cls);
    if (p.photo) { const i = el("img"); i.src = p.photo; i.alt = full(p); i.onerror = () => { i.remove(); box.textContent = initials(p); }; box.append(i); }
    else box.textContent = initials(p);
    return box;
  };

  data.departments.forEach(d => {
    const sec = el("div", "sd-group");
    const head = el("div", "sd-head"); head.append(el("h2", null, d.name), el("span", null, d.people.length + " staff"));
    const grid = el("div", "sd-grid");
    d.people.forEach(p => {
      const card = el("button", "sd-card"); card.type = "button";
      const info = el("div"); info.append(el("h3", null, full(p)), el("span", "sd-role", p.role));
      card.append(avatar(p, "sd-avatar"), info);
      card.addEventListener("click", () => open(p));
      grid.append(card);
    });
    sec.append(head, grid); root.append(sec);
  });

  const form = dlg.querySelector("form"), status = dlg.querySelector(".sd-status"), send = form.querySelector("button[type=submit]");
  let current = null;

  function open(p) {
    current = p; status.textContent = ""; status.className = "sd-status"; form.reset();
    const slot = dlg.querySelector(".sd-profile"); slot.replaceChildren(avatar(p, "sd-avatar sd-avatar-lg"), el("h3", null, full(p)), el("span", "sd-role", p.role));
    const pills = el("div", "sd-pills");
    pills.append(el("span", "sd-pill", "Room " + p.room), el("span", "sd-pill sd-pill-ext", "Ext. " + p.ext));
    slot.append(pills);
    dlg.querySelector(".sd-to").textContent = "Send a message to " + full(p);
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
        body: JSON.stringify({ ...f, staffName: full(current), staffRole: current.role, room: current.room, ext: current.ext, discordId: current.discordId }) });
      if (!res.ok) throw new Error();
      status.className = "sd-status sd-ok"; status.textContent = "Sent! " + full(current) + " has been notified and will reach out.";
      form.reset();
    } catch (_) { status.className = "sd-status sd-err"; status.textContent = "Couldn't send. Please try again in a moment."; }
    send.disabled = false;
  });
})();
