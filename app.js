/* Shared app logic. TODO markers are where the Termux API plugs in. */
const API_BASE = "http://127.0.0.1:8080/api";
const KEY = "fbclone.profile";

const DEFAULTS = {
  name: "Jordan Reyes", first: "Jordan",
  bio: "Austin by way of Denver. BBQ, FC, and bad decisions.",
  dob: "March 14, 1996", city: "Austin, Texas", from: "Denver, Colorado",
  work: "Dell Technologies", school: "University of Texas at Austin",
  avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  cover: "https://images.unsplash.com/photo-1531218150217-54595bc2b934?w=1200&q=80"
};

const SPRITE = `<svg class="sprite"><defs>
<symbol id="i-home" viewBox="0 0 24 24"><path d="M12 3 3 11h3v9h5v-6h2v6h5v-9h3z"/></symbol>
<symbol id="i-friends" viewBox="0 0 24 24"><path d="M9 11a4 4 0 100-8 4 4 0 000 8zm7.5 1a3 3 0 100-6 3 3 0 000 6zM1 20c0-3.3 3.6-6 8-6s8 2.7 8 6v1H1v-1zm17.6-5.8c2.6.5 4.4 2.3 4.4 4.8v1h-5.4v-1c0-1.9-.8-3.6-2.1-4.9.9-.2 1.9-.2 3.1.1z"/></symbol>
<symbol id="i-video" viewBox="0 0 24 24"><path d="M3 7a2 2 0 012-2h9a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7zm14 3l4-2.5v9L17 14v-4z"/></symbol>
<symbol id="i-market" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M3 10h18l-2-6H5l-2 6zm1 2v8h16v-8H4zm4 2h6v4H8v-4z"/></symbol>
<symbol id="i-bell" viewBox="0 0 24 24"><path d="M12 3a6 6 0 00-6 6v4l-2 3v1h16v-1l-2-3V9a6 6 0 00-6-6zm0 18a2.5 2.5 0 002.5-2.5h-5A2.5 2.5 0 0012 21z"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><circle cx="5" cy="7" r="2"/><circle cx="12" cy="7" r="2"/><circle cx="19" cy="7" r="2"/><circle cx="5" cy="14" r="2"/><circle cx="12" cy="14" r="2"/><circle cx="19" cy="14" r="2"/><circle cx="5" cy="21" r="2"/><circle cx="12" cy="21" r="2"/><circle cx="19" cy="21" r="2"/></symbol>
<symbol id="i-msg" viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-7.3 16.8L3 22l3.4-1.6A10 10 0 1012 2zm1.3 12.6l-2.7-2.8-5 2.8 5.5-5.9 2.7 2.8 4.9-2.8-5.4 5.9z"/></symbol>
<symbol id="i-search" viewBox="0 0 24 24"><path d="M10 3a7 7 0 105.2 11.7l4.1 4.1 1.4-1.4-4.1-4.1A7 7 0 0010 3zm0 2a5 5 0 110 10 5 5 0 010-10z"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z"/></symbol>
<symbol id="i-photo" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M4 4h16a1 1 0 011 1v14a1 1 0 01-1 1H4a1 1 0 01-1-1V5a1 1 0 011-1zm1 2v9l4-4 3 3 3-4 4 5V6H5z"/></symbol>
<symbol id="i-smile" viewBox="0 0 24 24"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-3.5 7a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm7 0a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM7 14a5 5 0 0010 0H7z"/></symbol>
<symbol id="i-like" viewBox="0 0 24 24"><path d="M7 21H3V10h4v11zm4.5-19c1.2 0 2 .9 2 2v5H19a2 2 0 012 2.3l-1 6A2 2 0 0118 21H9V11l2.5-9z"/></symbol>
<symbol id="i-comment" viewBox="0 0 24 24"><path d="M12 3c5 0 9 3.1 9 7s-4 7-9 7c-1 0-2-.1-2.9-.3L5 19l.9-3.4C4.1 14.2 3 12.2 3 10c0-3.9 4-7 9-7z"/></symbol>
<symbol id="i-share" viewBox="0 0 24 24"><path d="M14 5V2L4 11l10 9v-3c5 0 8 2 8 5 0-8-4-11-8-11z"/></symbol>
<symbol id="i-dots" viewBox="0 0 24 24"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></symbol>
<symbol id="i-back" viewBox="0 0 24 24"><path d="M15.4 4.6 8 12l7.4 7.4 1.4-1.4L10.8 12l6-6z"/></symbol>
<symbol id="i-globe" viewBox="0 0 24 24"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm6.9 9h-3a15 15 0 00-1.2-5.5A8 8 0 0118.9 11zM12 4c.8 0 1.9 2.4 2.2 7H9.8C10.1 6.4 11.2 4 12 4zM8.3 5.5A15 15 0 007.1 11h-3a8 8 0 014.2-5.5zM4.1 13h3a15 15 0 001.2 5.5A8 8 0 014.1 13zM12 20c-.8 0-1.9-2.4-2.2-7h4.4c-.3 4.6-1.4 7-2.2 7z"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 4.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5z"/></symbol>
<symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 21l-1.5-1.4C5 14.9 2 12.2 2 8.9A5 5 0 0112 6a5 5 0 0110 2.9c0 3.3-3 6-8.5 10.7z"/></symbol>
<symbol id="i-work" viewBox="0 0 24 24"><path d="M9 3h6a2 2 0 012 2v2h4v14H3V7h4V5a2 2 0 012-2zm0 4h6V5H9v2z"/></symbol>
<symbol id="i-school" viewBox="0 0 24 24"><path d="M12 3L1 9l11 6 9-4.9V17h2V9L12 3zM5 13.2V17c0 1.7 3.1 3 7 3s7-1.3 7-3v-3.8l-7 3.8-7-3.8z"/></symbol>
<symbol id="i-events" viewBox="0 0 24 24"><path d="M4 5h16a1 1 0 011 1v14a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zm1 6v8h14v-8H5zm3-5v2h2V6H8zm6 0v2h2V6h-2z"/></symbol>
<symbol id="i-camera" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M9 3h6l1.5 2H21a1 1 0 011 1v13a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1h4.5L9 3zm3 5a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z"/></symbol>
<symbol id="i-thumb" viewBox="0 0 24 24"><path d="M7 21H3V10h4v11zm4.5-19c1.2 0 2 .9 2 2v5H19a2 2 0 012 2.3l-1 6A2 2 0 0118 21H9V11l2.5-9z"/></symbol>
<symbol id="i-edit" viewBox="0 0 24 24"><path d="M3 17.2V21h3.8L18 9.8 14.2 6 3 17.2zM20.7 7.1a1 1 0 000-1.4l-2.4-2.4a1 1 0 00-1.4 0l-1.9 1.9L18.8 9l1.9-1.9z"/></symbol>
</defs></svg>`;

function profile(){
  try{ return Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem(KEY)||"{}")); }
  catch(e){ return Object.assign({}, DEFAULTS); }
}
function saveProfile(patch){
  const p = Object.assign(profile(), patch);
  p.first = (p.name||"").split(" ")[0] || "there";
  localStorage.setItem(KEY, JSON.stringify(p));
  paint();
  // TODO backend: fetch(API_BASE + "/profile", {method:"PUT", body:JSON.stringify(patch)})
}
function paint(){
  const p = profile();
  document.querySelectorAll("[data-bind]").forEach(el => el.textContent = p[el.dataset.bind] || "");
  document.querySelectorAll("[data-img]").forEach(el => {
    const v = p[el.dataset.img];
    if (v) el.style.backgroundImage = `url("${v}")`;
  });
}
function readFile(file, cb){
  const r = new FileReader();
  r.onload = () => cb(r.result);
  r.readAsDataURL(file);
}

document.addEventListener("DOMContentLoaded", () => {
  const host = document.getElementById("sprite-host");
  if (host) host.innerHTML = SPRITE;
  paint();

  document.querySelectorAll("[data-like]").forEach(b =>
    b.addEventListener("click", () => b.classList.toggle("liked")));

  document.querySelectorAll("[data-comment]").forEach(b =>
    b.addEventListener("click", () => {
      const box = b.closest(".post").querySelector(".comments");
      box.classList.toggle("open");
      const i = box.querySelector("input");
      if (i) i.focus();
    }));

  document.querySelectorAll(".comment-form input").forEach(inp =>
    inp.addEventListener("keydown", e => {
      if (e.key !== "Enter" || !inp.value.trim()) return;
      const c = document.createElement("div");
      c.className = "comment";
      c.innerHTML = `<div class="av" style="background-image:url('${profile().avatar}')"></div><div class="bub"><b>${profile().name}</b>${inp.value.trim()}</div>`;
      inp.closest(".comments").insertBefore(c, inp.parentElement);
      inp.value = "";
    }));

  const scrim = document.getElementById("scrim");
  const sheet = document.getElementById("editSheet");
  if (sheet) {
    const closeSheet = () => { sheet.classList.remove("open"); scrim.classList.remove("open"); };
    const openSheet = () => {
      const p = profile();
      const set = (id,v) => { const el = document.getElementById(id); if (el) el.value = v; };
      set("fName",p.name); set("fBio",p.bio); set("fDob",p.dob);
      set("fCity",p.city); set("fWork",p.work);
      sheet.classList.add("open"); scrim.classList.add("open");
    };
    document.querySelectorAll("[data-open-edit]").forEach(b => b.addEventListener("click", openSheet));
    scrim.addEventListener("click", closeSheet);
    document.querySelectorAll("[data-close-sheet]").forEach(b => b.addEventListener("click", closeSheet));

    const av = document.getElementById("avatarFile");
    const cv = document.getElementById("coverFile");
    if (av) av.addEventListener("change", () => av.files[0] && readFile(av.files[0], u => saveProfile({avatar:u})));
    if (cv) cv.addEventListener("change", () => cv.files[0] && readFile(cv.files[0], u => saveProfile({cover:u})));

    const save = document.getElementById("saveProfile");
    if (save) save.addEventListener("click", () => {
      saveProfile({
        name: document.getElementById("fName").value,
        bio: document.getElementById("fBio").value,
        dob: document.getElementById("fDob").value,
        city: document.getElementById("fCity").value,
        work: document.getElementById("fWork").value
      });
      closeSheet();
    });
  }

  const send = document.getElementById("sendBtn");
  if (send) {
    const input = document.getElementById("chatInput");
    const thread = document.getElementById("thread");
    const push = () => {
      if (!input.value.trim()) return;
      const b = document.createElement("div");
      b.className = "bubble me";
      b.textContent = input.value.trim();
      thread.appendChild(b);
      input.value = "";
      window.scrollTo(0, document.body.scrollHeight);
    };
    send.addEventListener("click", push);
    input.addEventListener("keydown", e => { if (e.key === "Enter") push(); });
  }
});