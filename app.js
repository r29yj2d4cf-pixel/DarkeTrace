const platforms = [
  ["Instagram", u => `https://www.instagram.com/${encodeURIComponent(u)}/`],
  ["TikTok", u => `https://www.tiktok.com/@${encodeURIComponent(u)}`],
  ["YouTube", u => `https://www.youtube.com/@${encodeURIComponent(u)}`],
  ["Facebook", u => `https://www.facebook.com/${encodeURIComponent(u)}`],
  ["X / Twitter", u => `https://x.com/${encodeURIComponent(u)}`],
  ["Reddit", u => `https://www.reddit.com/user/${encodeURIComponent(u)}/`],
  ["GitHub", u => `https://github.com/${encodeURIComponent(u)}`],
  ["Pinterest", u => `https://www.pinterest.com/${encodeURIComponent(u)}/`],
  ["Twitch", u => `https://www.twitch.tv/${encodeURIComponent(u)}`],
  ["Discord", u => `https://discord.com/users/${encodeURIComponent(u)}`],
  ["Snapchat", u => `https://www.snapchat.com/add/${encodeURIComponent(u)}`],
  ["Telegram", u => `https://t.me/${encodeURIComponent(u)}`],
  ["Steam", u => `https://steamcommunity.com/id/${encodeURIComponent(u)}`],
  ["Roblox", u => `https://www.roblox.com/search/users?keyword=${encodeURIComponent(u)}`],
  ["Spotify", u => `https://open.spotify.com/search/${encodeURIComponent(u)}`],
  ["SoundCloud", u => `https://soundcloud.com/${encodeURIComponent(u)}`],
  ["Medium", u => `https://medium.com/@${encodeURIComponent(u)}`],
  ["Tumblr", u => `https://${encodeURIComponent(u)}.tumblr.com/`],
  ["Threads", u => `https://www.threads.net/@${encodeURIComponent(u)}`],
  ["LinkedIn", u => `https://www.linkedin.com/search/results/all/?keywords=${encodeURIComponent(u)}`],
  ["GitLab", u => `https://gitlab.com/${encodeURIComponent(u)}`],
  ["Stack Overflow", u => `https://stackoverflow.com/users?tab=users&search=${encodeURIComponent(u)}`],
  ["Keybase", u => `https://keybase.io/${encodeURIComponent(u)}`],
  ["Kaggle", u => `https://www.kaggle.com/${encodeURIComponent(u)}`],
  ["Patreon", u => `https://www.patreon.com/${encodeURIComponent(u)}`],
  ["Behance", u => `https://www.behance.net/${encodeURIComponent(u)}`],
  ["Dribbble", u => `https://dribbble.com/${encodeURIComponent(u)}`],
  ["Vimeo", u => `https://vimeo.com/${encodeURIComponent(u)}`],
  ["Flickr", u => `https://www.flickr.com/people/${encodeURIComponent(u)}/`],
  ["Mastodon", u => `https://mastodon.social/@${encodeURIComponent(u)}`]
];

const searchForm = document.getElementById("searchForm");
if (searchForm) {
  searchForm.addEventListener("submit", event => {
    event.preventDefault();
    const username = document.getElementById("username").value.trim().replace(/^@+/, "");
    if (!username) return;
    window.location.href = `results.html?username=${encodeURIComponent(username)}`;
  });
}

const resultContainer = document.getElementById("platformResults");
if (resultContainer) {
  const params = new URLSearchParams(window.location.search);
  const username = (params.get("username") || "").trim().replace(/^@+/, "").slice(0, 60);
  document.getElementById("queryPill").textContent = `@${username || "non renseigné"}`;
  document.getElementById("pageTitle").textContent = username ? "RÉSULTATS" : "RECHERCHE VIDE";
  document.getElementById("countLabel").textContent = `${platforms.length} PLATEFORMES`;
  if (!username) {
    resultContainer.innerHTML = `<p class="muted">Aucun pseudo fourni. <a href="index.html">Retourner à la recherche</a>.</p>`;
  } else {
    platforms.forEach(([name, makeUrl]) => {
      const url = makeUrl(username);
      const card = document.createElement("article");
      card.className = "result-card";
      const title = document.createElement("strong");
      title.textContent = name;
      const status = document.createElement("span");
      status.className = "pending";
      status.textContent = "À vérifier";
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Ouvrir le lien ↗";
      card.append(title, status, link);
      resultContainer.appendChild(card);
    });
  }

  const fields = ["firstName", "lastName", "birthDate", "city", "bio", "source"];
  const preview = document.getElementById("profilePreview");
  document.getElementById("saveProfile").addEventListener("click", () => {
    const values = Object.fromEntries(fields.map(id => [id, document.getElementById(id).value.trim()]));
    const labels = {
      firstName: "Prénom", lastName: "Nom", birthDate: "Date de naissance",
      city: "Ville", bio: "Biographie", source: "Source"
    };
    preview.replaceChildren();
    const label = document.createElement("span");
    label.className = "preview-label";
    label.textContent = "APERÇU — INFORMATIONS FOURNIES";
    preview.appendChild(label);
    fields.forEach(id => {
      const row = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = `${labels[id]} : `;
      const value = values[id] || "Non renseigné";
      if (id === "source" && values[id]) {
        const a = document.createElement("a");
        a.href = values[id];
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = "Consulter la source";
        row.append(strong, a);
      } else {
        row.append(strong, document.createTextNode(value));
      }
      preview.appendChild(row);
    });
  });
  document.getElementById("clearProfile").addEventListener("click", () => {
    fields.forEach(id => document.getElementById(id).value = "");
    preview.innerHTML = `<span class="preview-label">APERÇU</span><p>Aucune information ajoutée. Les champs non renseignés restent indiqués comme tels.</p>`;
  });
}