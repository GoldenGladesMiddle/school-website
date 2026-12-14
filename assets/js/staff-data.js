/* ===== EDIT ONLY THIS FILE to change staff, departments, rooms, extensions ===== */
window.GGM_STAFF = {
  // Departments show in this order. Add/remove/rename freely.
  departments: [
    { name: "Senior Leadership", people: [
      { prefix: "Mr.", name: "Kel Jordan",    role: "School Director",      room: "1102", ext: "2103", robloxId: "665476130", discordId: "869006861305806879" },
      { prefix: "Ms.", name: "Kita Fever",    role: "Vice Director",        room: "1103", ext: "2104", robloxId: "1883081690", discordId: "1236494231145549886" },
      { prefix: "Ms.", name: "Niyla Redding", role: "Dean of Students",     room: "1104", ext: "2105", robloxId: "1169208564", discordId: "" },
      { prefix: "",    name: "",              role: "Campus Administrator", room: "1105", ext: "2106", robloxId: "", discordId: "" },
      { prefix: "",    name: "",              role: "Campus Administrator", room: "1106", ext: "2107", robloxId: "", discordId: "" },
      { prefix: "",    name: "",              role: "Campus Administrator", room: "1107", ext: "2108", robloxId: "", discordId: "" }
    ]},
    { name: "Instruction", people: [
      { prefix: "Ms.", name: "Staff Name", role: "Teacher, Mathematics", room: "1315", ext: "2301", robloxId: "", discordId: "" },
      { prefix: "Mr.", name: "Staff Name", role: "Teacher, English",     room: "1316", ext: "2302", robloxId: "", discordId: "" }
    ]},
    { name: "Campus Operations", people: [
      { prefix: "", name: "Security Desk", role: "Campus Security & Safety", room: "Main Hall", ext: "2199", robloxId: "", discordId: "" }
    ]}
  ]
};
/* prefix + name: leave both "" for an open position (card shows just the role with a placeholder icon).
   robloxId: the number in their Roblox profile link (roblox.com/users/123456789/profile -> "123456789").
             Their headshot loads automatically. Leave "" for the placeholder icon.
   discordId: numeric Discord user ID (Developer Mode > right-click user > Copy User ID). "" = no ping.
   TIP: every person line except the LAST one in a list needs a comma at the end. */

window.GGM_FORM = {
  endpoint: "https://coltxjqtvppnbdcggmdh.supabase.co/functions/v1/staff-contact"
};
