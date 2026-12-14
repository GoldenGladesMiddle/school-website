/* ===== EDIT ONLY THIS FILE to change staff, departments, photos, rooms, extensions ===== */
window.GGM_STAFF = {
  // Departments show in this order. Add/remove/rename freely.
  departments: [
    { name: "Senior Leadership", people: [
      { prefix: "Mr.",  name: "Kel Jordan", role: "School Director", room: "1102", ext: "2103", photo: "", discordId: "" },
      { prefix: "Ms.",  name: "Kita Fever", role: "Vice Director", room: "1103", ext: "2104", photo: "", discordId: "" },
      { prefix: "Ms.",  name: "Niyla Redding", role: "Dean of Students", room: "1104", ext: "2105", photo: "", discordId: "" }
      { prefix: "",  name: "", role: "Campus Administrator", room: "1105", ext: "2106", photo: "", discordId: "" },
      { prefix: "",  name: "", role: "Campus Administrator", room: "1106", ext: "2107", photo: "", discordId: "" },
      { prefix: "",  name: "", role: "Campus Administrator", room: "1107", ext: "2108", photo: "", discordId: "" }
    ]},
    { name: "Instruction", people: [
      { prefix: "Ms.",  name: "Staff Name", role: "Teacher, Mathematics", room: "1315", ext: "2301", photo: "", discordId: "" },
      { prefix: "Mr.",  name: "Staff Name", role: "Teacher, English",     room: "1316", ext: "2302", photo: "", discordId: "" }
    ]},
    { name: "Campus Operations", people: [
      { prefix: "",     name: "Security Desk", role: "Campus Security & Safety", room: "Main Hall", ext: "2199", photo: "", discordId: "" }
    ]}
  ]
};
/* photo: path like "../assets/images/staff/name.png" (leave "" for a placeholder).
   discordId: the staff member's numeric Discord user ID (Discord > Settings > Advanced > Developer Mode,
   then right-click their name > Copy User ID). Leave "" and the message posts without a ping. */

window.GGM_FORM = {
  endpoint: "https://coltxjqtvppnbdcggmdh.supabase.co/functions/v1/staff-contact"
};
