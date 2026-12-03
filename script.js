// Builds the page from config.js. You normally don't need to edit this file.

// ---------- Icons ----------
const ICONS = {
  reply: `<svg viewBox="0 0 24 24"><path d="M4 12a8 7 0 0 1 8-7h0a8 7 0 0 1 0 14H9l-4 3v-4.5A7 7 0 0 1 4 12z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  rt: `<svg viewBox="0 0 24 24"><path d="M7 4 3 8l4 4M3 8h12a4 4 0 0 1 4 4v1M17 20l4-4-4-4M21 16H9a4 4 0 0 1-4-4v-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  like: `<svg viewBox="0 0 24 24"><path d="M12 20s-8-4.6-8-10.2A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.8C20 15.4 12 20 12 20z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  likeOn: `<svg viewBox="0 0 24 24"><path d="M12 20s-8-4.6-8-10.2A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.8C20 15.4 12 20 12 20z" fill="currentColor"/></svg>`,
  share: `<svg viewBox="0 0 24 24"><path d="M12 15V3M7 8l5-5 5 5M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  pin: `<svg viewBox="0 0 24 24"><path d="M9 3h6l-1 6 4 4H6l4-4zM12 13v8" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  bird: `<svg viewBox="0 0 24 24" class="bird"><path fill="#fff" d="M23.6 4.6c-.9.4-1.8.6-2.8.8 1-.6 1.8-1.6 2.1-2.7-.9.6-2 1-3.1 1.2a4.9 4.9 0 0 0-8.4 4.5C7.4 8.2 3.8 6.3 1.4 3.3a4.9 4.9 0 0 0 1.5 6.6c-.8 0-1.6-.3-2.2-.6 0 2.4 1.7 4.4 3.9 4.8-.7.2-1.5.2-2.2.1.6 2 2.4 3.4 4.6 3.4A9.9 9.9 0 0 1 0 19.5 14 14 0 0 0 7.5 21.7c9.1 0 14-7.5 14-14v-.6c1-.7 1.8-1.6 2.1-2.5z"/></svg>`,
};

// ---------- Helpers ----------
const $ = (id) => document.getElementById(id);

// Make text safe to put in HTML
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// 15800 -> "15.8K", 616400 -> "616.4K", 312 -> "312"
const fmt = (n) => {
  if (typeof n !== "number") return esc(n);
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  if (n >= 1_000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  return String(n);
};

const badge = (verified) => (verified ? `<span class="verified"></span>` : "");

// A round picture. Shows the image if given; if it's missing or fails to load,
// the fallback (letter / icon) underneath stays visible.
function avatar(src, fallbackHTML, cls, bg = "") {
  return `<div class="${cls}"${bg ? ` style="background:${esc(bg)}"` : ""}>
      <span class="fallback">${fallbackHTML}</span>
      ${src ? `<img src="${esc(src)}" alt="" onerror="this.remove()">` : ""}
    </div>`;
}

const profileAvatar = (cls) =>
  avatar(PROFILE.avatar, esc(PROFILE.avatarLetter || PROFILE.name[0] || "?"), cls);

// Turn things like "w.wiki/b3f" or "https://..." into links
const linkify = (s) =>
  esc(s).replace(/(https?:\/\/\S+|\b[\w-]+(?:\.[\w-]+)+\/\S*)/g, (u) => {
    const href = u.startsWith("http") ? u : "https://" + u;
    return `<a href="${href}" target="_blank">${u.replace(/^https?:\/\//, "")}</a>`;
  });

// ---------- Fill in the profile ----------
document.title = `${PROFILE.name} (@${PROFILE.handle}) / Twitter`;
$("topName").innerHTML = esc(PROFILE.name) + badge(PROFILE.verified);
$("tweetCount").textContent = fmt(PROFILE.tweetCount);

if (PROFILE.banner) {
  $("banner").classList.add("has-image");
  $("banner").style.backgroundImage = `url("${PROFILE.banner}")`;
}
$("bannerText").textContent = PROFILE.bannerText || "";

$("profilePic").outerHTML = profileAvatar("profile-pic");
$("profileName").innerHTML = esc(PROFILE.name) + badge(PROFILE.verified);
$("profileHandle").textContent = "@" + PROFILE.handle;
$("bio").innerHTML = linkify(PROFILE.bio).replace(/\n/g, "<br>");

if (PROFILE.website) {
  $("website").textContent = PROFILE.website;
  $("website").href = PROFILE.website.startsWith("http") ? PROFILE.website : "https://" + PROFILE.website;
} else {
  $("websiteItem").style.display = "none";
}
$("joined").textContent = "Joined " + PROFILE.joined;
$("following").textContent = fmt(PROFILE.following);
$("followers").textContent = fmt(PROFILE.followers);

if (PROFILE.followedBy && PROFILE.followedBy.name) {
  $("followedBy").innerHTML =
    avatar(PROFILE.followedBy.avatar, esc(PROFILE.followedBy.name[0]), "mini-avatar") +
    ` Followed by ${esc(PROFILE.followedBy.name)}`;
} else {
  $("followedBy").style.display = "none";
}

// ---------- Logged-in account (bottom left) ----------
$("meAccount").innerHTML = `
  ${avatar(ME.avatar, ICONS.bird, "avatar avatar-twitter")}
  <div class="account-info">
    <div class="name">${esc(ME.name)} ${badge(ME.verified)}</div>
    <div class="handle">@${esc(ME.handle)}</div>
  </div>
  <div class="dots">···</div>`;

$("composePic").outerHTML = avatar(ME.avatar, ICONS.bird, "avatar avatar-twitter");

// ---------- Suggestions ----------
$("suggestions").innerHTML = SUGGESTIONS.map((s) => `
  <div class="suggest">
    ${avatar(s.avatar, esc(s.letter || s.name[0]), "avatar", s.color || "#536471")}
    <div class="s-info">
      <div class="name">${esc(s.name)} ${badge(s.verified)}</div>
      <div class="handle">@${esc(s.handle)}</div>
    </div>
    <button class="btn-follow sm">Follow</button>
  </div>`).join("");

// ---------- Trends ----------
$("trends").innerHTML = TRENDS.map((t) => `
  <div class="trend">
    <div>
      <div class="t-cat">${esc(t.category)}</div>
      <div class="t-name">${esc(t.name)}</div>
      <div class="t-count">${esc(t.tweets)}</div>
    </div>
    <span class="dots">···</span>
  </div>`).join("");

// ---------- Media grid ----------
document.querySelectorAll("#mediaGrid .m").forEach((cell, i) => {
  if (MEDIA[i]) cell.insertAdjacentHTML("beforeend", `<img src="${esc(MEDIA[i])}" alt="" onerror="this.remove()">`);
});

// ---------- Tweets ----------
const feed = $("feed");

function renderTweet(t, prepend = false) {
  const el = document.createElement("article");
  el.className = "tweet";
  const card = t.card
    ? `<a class="link-card" href="https://${esc(t.card.domain)}" target="_blank" onclick="event.stopPropagation()">
         <div class="link-img">${t.card.image ? `<img src="${esc(t.card.image)}" alt="" onerror="this.remove()">` : ""}</div>
         <div class="link-text"><span>${esc(t.card.domain)}</span><b>${esc(t.card.title)}</b></div>
       </a>`
    : "";
  const image = t.image ? `<img class="tweet-img" src="${esc(t.image)}" alt="" onerror="this.remove()">` : "";

  // Who posted it: each tweet can set its own name / handle / avatar / verified.
  // Anything not set falls back to PROFILE.
  const author = {
    name: t.name ?? PROFILE.name,
    handle: t.handle ?? PROFILE.handle,
    verified: t.verified ?? PROFILE.verified,
    avatar: t.avatar ?? PROFILE.avatar,
  };
  const authorLetter = t.avatarLetter ?? (t.name ? t.name[0] : PROFILE.avatarLetter || PROFILE.name[0] || "?");

  el.innerHTML = `
    ${t.pinned ? `<div class="pinned"><span class="pin-ic">${ICONS.pin}</span>Pinned Tweet</div>` : ""}
    <div class="tweet-row">
      ${avatar(author.avatar, esc(authorLetter), "profile-pic small")}
      <div class="tweet-body">
        <div class="tweet-head">
          <span class="name">${esc(author.name)} ${badge(author.verified)}</span>
          <span class="handle">@${esc(author.handle)} · ${esc(t.date)}</span>
          <span class="dots">···</span>
        </div>
        <div class="tweet-text">${linkify(t.text)}</div>
        ${image}
        ${card}
        <div class="actions">
          <button class="action reply"><span class="ic">${ICONS.reply}</span><span class="n">${fmt(t.replies)}</span></button>
          <button class="action rt"><span class="ic">${ICONS.rt}</span><span class="n">${fmt(t.retweets)}</span></button>
          <button class="action like"><span class="ic">${ICONS.like}</span><span class="n">${fmt(t.likes)}</span></button>
          <button class="action share"><span class="ic">${ICONS.share}</span></button>
        </div>
      </div>
    </div>`;

  // Like toggle
  const like = el.querySelector(".like");
  like.addEventListener("click", (e) => {
    e.stopPropagation();
    const on = like.classList.toggle("on");
    t.likes += on ? 1 : -1;
    like.querySelector(".ic").innerHTML = on ? ICONS.likeOn : ICONS.like;
    like.querySelector(".n").textContent = fmt(t.likes);
  });

  // Retweet toggle
  const rt = el.querySelector(".rt");
  rt.addEventListener("click", (e) => {
    e.stopPropagation();
    const on = rt.classList.toggle("on");
    t.retweets += on ? 1 : -1;
    rt.querySelector(".n").textContent = fmt(t.retweets);
  });

  // New tweets go right after the pinned tweet
  if (prepend && feed.firstChild) {
    const afterPinned = feed.firstChild.querySelector(".pinned") ? feed.children[1] : feed.firstChild;
    feed.insertBefore(el, afterPinned || null);
  } else {
    feed.appendChild(el);
  }
}

TWEETS.forEach((t) => renderTweet(t));

// ---------- Tabs ----------
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
  });
});

// ---------- Follow buttons ----------
let followers = PROFILE.followers;
document.querySelectorAll(".btn-follow").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const on = btn.classList.toggle("following");
    btn.textContent = on ? "Following" : "Follow";
    if (btn.id === "mainFollow" && typeof followers === "number") {
      followers += on ? 1 : -1;
      $("followers").textContent = fmt(followers);
    }
  });
  btn.addEventListener("mouseenter", () => {
    if (btn.classList.contains("following")) btn.textContent = "Unfollow";
  });
  btn.addEventListener("mouseleave", () => {
    if (btn.classList.contains("following")) btn.textContent = "Following";
  });
});

// ---------- Compose modal ----------
const modal = $("modal");
const text = $("composeText");
const count = $("charCount");
const send = $("sendTweet");

$("openCompose").onclick = () => {
  modal.classList.add("open");
  text.focus();
};
$("closeCompose").onclick = () => modal.classList.remove("open");
modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") modal.classList.remove("open"); });

text.addEventListener("input", () => {
  count.textContent = 280 - text.value.length;
  send.disabled = text.value.trim().length === 0;
});

send.addEventListener("click", () => {
  renderTweet({ date: "now", text: text.value.trim(), replies: 0, retweets: 0, likes: 0 }, true);
  text.value = "";
  count.textContent = 280;
  send.disabled = true;
  modal.classList.remove("open");
});
