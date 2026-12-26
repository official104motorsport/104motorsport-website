const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (menuToggle && nav) {
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));
}


const lightbox = document.getElementById('lightbox');
const caption = document.getElementById('lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');

if (lightbox && caption && lightboxClose) {
  document.querySelectorAll('.gallery-tile').forEach(tile => {
    tile.addEventListener('click', () => {
      caption.textContent = tile.dataset.caption || '104 Motorsport';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });
}
const driverProfiles = {
  hayden: {
    name: "Hayden",
    number: "2",
    role: "Development Split",
    image: "images/hayden.png",
    colour: "radial-gradient(ellipse at 70% 35%, #7f252e, #1b1118 65%)",
    bestResult: "4th",
    championship: "10th",
    seasons: "3",
    poles: "0",
    podiums: "0",
    wins: "0",
    bio: "One of 104 Motorsport’s lead drivers, Hayden brings a competitive mindset and a strong focus on consistency and clean racing. A regular contender in iRacing Supercars, he continues to push for strong results across league and endurance racing."
  },
  jackson: {
    name: "Jackson",
    number: "104",
    role: "Development Split",
    image: "images/jackson.png",
    colour: "radial-gradient(ellipse at 70% 35%, #103f43, #101b1e 65%)",
    bestResult: "3rd",
    championship: "9th",
    seasons: "3",
    poles: "0",
    podiums: "0",
    wins: "0",
    bio: "A fast and experienced member of the 104 Motorsport lineup, Jackson is known for his pace. A key part of the team across both spint and endurance events, he continues to fight at the front of the feild."
  },
  bryce: {
    name: "Bryce",
    number: "892",
    role: "Development Split",
    image: "images/bryce.png",
    colour: "radial-gradient(ellipse at 70% 35%, #21577b, #101820 65%)",
    bestResult: "6th",
    championship: "11th",
    seasons: "2",
    poles: "0",
    podiums: "0",
    wins: "0",
    bio: "A rising driver within 104 Motorsport, Bryce brings speed, composure and a strong focus on clean racing to the team. After strong improvments throughout the season, he continues to develop his racecraft and establish himself as a competitive force in iRacing Supercars."
  },
  colby: {
    name: "Colby",
    number: "623",
    role: "Elite Split",
    image: "images/colby.png",
    colour: "radial-gradient(ellipse at 70% 35%, #985125, #211710 65%)",
    bestResult: "30th",
    championship: "N/A",
    seasons: "1",
    poles: "0",
    podiums: "0",
    wins: "0",
    bio: "Colby is a new full time driver for 104 motorsport. Colby did the 2026 iracing bathurst 1000 with bryce as a co driver and after a impressive run he has signed with the team to run a season with 104 motorsport in gsrc"
  },
  ben: {
    name: "Ben",
    number: "87",
    role: "Development Split",
    image: "images/ben.png",
    colour: "radial-gradient(ellipse at 70% 35%, #555967, #14151b 65%)",
    bestResult: "19th",
    championship: "N/A",
    seasons: "1",
    poles: "0",
    podiums: "1",
    wins: "0",
    bio: "A new addition to 104 Motorsport, Ben Meade joins the team ready to make his mark in gsrc. he’ll be looking to build experience, improve consistency and work his way further up the field as he settles into the team."
  },
  craig: {
    name: "Craig",
    number: "144",
    role: "Elite Split",
    image: "images/craig.png",
    colour: "radial-gradient(ellipse at 70% 35%, #89703b, #201d15 65%)",
    bestResult: "2nd",
    championship: "N/A",
    seasons: "1",
    poles: "3",
    podiums: "2",
    wins: "0",
    bio: "A fast and competitive driver, Craig joins 104 Motorsport ready to challenge the field in iRacing Supercars. Bringing strong pace and the potential to fight towards the front, he’ll be looking to turn that speed into consistent results and establish himself as a serious competitor within the team."
  }
};

// Make the driver cards clickable on the homepage.
document.querySelectorAll(".driver-card[data-driver]").forEach(card => {
  card.addEventListener("click", event => {
    if (event.target.closest("a")) return;

    window.location.href =
      "driver.html?driver=" + encodeURIComponent(card.dataset.driver);
  });

  card.addEventListener("keydown", event => {
    if (event.target !== card) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      window.location.href =
        "driver.html?driver=" + encodeURIComponent(card.dataset.driver);
    }
  });
});

// Load the selected driver's profile.
const profileRoot = document.getElementById("driver-profile");

if (profileRoot) {
  const driverKey = new URLSearchParams(window.location.search).get("driver");
  const driver = driverProfiles[driverKey];

  if (!driver) {
    profileRoot.innerHTML = `
      <h1>Driver not found</h1>
      <a class="profile-back" href="index.html#drivers">Back to drivers</a>
    `;
  } else {
    document.title = driver.name + " | 104 Motorsport";

    profileRoot.innerHTML = `
     <div class="profile-hero" style="--driver-colour: ${driver.colour}">
  <img class="profile-car" src="${driver.image}" alt="${driver.name}'s race car">
        <div class="profile-hero-content">
          <div class="profile-eyebrow">104 Motorsport / Driver Profile</div>
          <h1 class="profile-name">${driver.name}</h1>
          <div class="profile-role">${driver.role}</div>
          <p>Supercars Driver</p>
        </div>
        <div class="profile-number">#${driver.number}</div>
      </div>

      <section class="profile-section">
        <h2>Driver Statistics</h2>
<p class="profile-subtitle">Gentlemen's Sim Racing Club (Gentlemen's Sim Racing Club)</p>
        <div class="profile-stats">
          <div class="profile-stat">
            <strong>${driver.bestResult}</strong>
            <span>Best Race Result</span>
          </div>
          <div class="profile-stat">
            <strong>${driver.championship}</strong>
            <span>Best Championship Result</span>
          </div>
          <div class="profile-stat">
            <strong>${driver.seasons}</strong>
            <span>Seasons With 104</span>
          </div>
<div class="profile-stat">
  <strong>${driver.wins}</strong>
  <span>Wins</span>
</div>
<div class="profile-stat">
  <strong>${driver.poles}</strong>
  <span>Pole Positions</span>
</div>
<div class="profile-stat">
  <strong>${driver.podiums}</strong>
  <span>Podiums</span>
</div>
        </div>
      </section>

      <section class="profile-section">
        <h2>About the Driver</h2>
        <p class="profile-bio">${driver.bio}</p>
      </section>
    `;
  }
}

// Animate the five starting lights on the homepage.
// 104 Motorsport starting lights
(function () {
  const lights = document.querySelectorAll("#raceLights .start-light");
console.log("Lights found:", lights.length);

  if (lights.length !== 5) return;

  let index = 0;

  function turnOffAll() {
    lights.forEach(light => light.classList.remove("on"));
  }

  function lightNext() {
    if (index < 5) {
      lights[index].classList.add("on");
      index++;
      setTimeout(lightNext, 700);
    } else {
      setTimeout(() => {
        turnOffAll();
        index = 0;
        setTimeout(lightNext, 2200);
      }, 1200);
    }
  }

  turnOffAll();
  lightNext();
})();


(() => {
  const photosByCategory = {
    "Gentlemans Sim Racing": [
      "images/on-track/race-1.png",
      "images/on-track/race-2.png",
      "images/on-track/race-3.png",
      "images/on-track/race-3b.png",
      "images/on-track/race-3c.png",
      "images/on-track/race-4.png",
      "images/on-track/race-5.png",
      "images/on-track/race-5a.png",
      "images/on-track/race-5b.png",
      "images/on-track/race-6.png",
      "images/on-track/race-7.png",
      "images/on-track/race-8.png",
      "images/on-track/race-9.png",
      "images/on-track/race-10.png",
      "images/on-track/race-11.png",
      "images/on-track/race-12.png",
      "images/on-track/race-13.png",
      "images/on-track/race-14.png",
      "images/on-track/race-15.png",
      "images/on-track/race-16.png",
      "images/on-track/race-17.png",
      "images/on-track/race-18.png",
      "images/on-track/race-19.png",
      "images/on-track/race-20.png",
      "images/on-track/race-21.png",
      "images/on-track/race-22.png",
      "images/on-track/race-23.png",
      "images/on-track/race-24.png",
      "images/on-track/race-25.png",
      "images/on-track/race-26.png",
      "images/on-track/race-27.png",
      "images/on-track/race-28.png",
      "images/on-track/race-29.png",
      "images/on-track/race-30.png",
      "images/on-track/race-222.png",
      "images/on-track/race-333.png",
      "images/on-track/race-31.png",
      "images/on-track/race-32.png",
      "images/on-track/race-33.png",
      "images/on-track/race-34.png",
      "images/on-track/race-35.png",
      "images/on-track/race-36.png",
      "images/on-track/race-37.png",
      "images/on-track/race-38.png"
    ],

    "Liveries": [],

    "Team moments": [
      "images/behind-the-scenes/paddock1.jpg",
      "images/race-weekend/weekend1.jpg",
      "images/team-photos/team1.jpg"
    ]
  };

  const categoryNames = {
    "Gentlemans Sim Racing": "Gentlemen's Sim Racing Club",
    "Liveries": "Liveries",
    "Team moments": "Team Moments"
  };

  const params = new URLSearchParams(window.location.search);
const category = (params.get("category") || "").trim();
console.log("Gallery category:", category);
console.log("Available categories:", Object.keys(photosByCategory));
  const grid = document.getElementById("galleryGrid");
  const title = document.getElementById("galleryCategoryTitle");
  const viewer = document.getElementById("photoViewer");
  const largePhoto = document.getElementById("photoLarge");
  const counter = document.getElementById("photoCounter");
  const photoClose = document.getElementById("photoClose");
  const photoPrev = document.getElementById("photoPrev");
  const photoNext = document.getElementById("photoNext");

  let currentPhotos = [];
  let currentIndex = 0;



  // ONLY RUN THE PHOTO GALLERY ON gallery.html
  if (!grid || !viewer) return;

  if (!photosByCategory[category]) {
    title.textContent = "Gallery";
    grid.innerHTML = "<p>Please return to the homepage and select a gallery category.</p>";
    return;
  }

  currentPhotos = photosByCategory[category];
  title.textContent = categoryNames[category];

  if (currentPhotos.length === 0) {
    grid.innerHTML = "<p>Photos coming soon.</p>";
  } else {
    currentPhotos.forEach((src, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "gallery-thumb";
      button.setAttribute("aria-label", `Open photo ${index + 1}`);

      const img = document.createElement("img");
      img.src = src;
      img.alt = `${title.textContent} photo ${index + 1}`;
      img.loading = "lazy";

      img.addEventListener("error", () => button.remove());

      button.appendChild(img);
      button.addEventListener("click", () => openPhoto(index));
      grid.appendChild(button);
    });
  }

  function openPhoto(index) {
    if (!currentPhotos.length) return;

    currentIndex = index;
    largePhoto.src = currentPhotos[currentIndex];
    largePhoto.alt = "104 Motorsport photo";
    counter.textContent = `${currentIndex + 1} / ${currentPhotos.length}`;

    viewer.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closePhoto() {
    viewer.hidden = true;
    document.body.style.overflow = "";
  }

  function changePhoto(direction) {
    if (!currentPhotos.length) return;

    currentIndex =
      (currentIndex + direction + currentPhotos.length) %
      currentPhotos.length;

    openPhoto(currentIndex);
  }

  photoClose.addEventListener("click", closePhoto);
  photoPrev.addEventListener("click", () => changePhoto(-1));
  photoNext.addEventListener("click", () => changePhoto(1));

  viewer.addEventListener("click", event => {
    if (event.target === viewer) closePhoto();
  });

  document.addEventListener("keydown", event => {
    if (viewer.hidden) return;
    if (event.key === "Escape") closePhoto();
    if (event.key === "ArrowLeft") changePhoto(-1);
    if (event.key === "ArrowRight") changePhoto(1);
  });
})();
/* 104 MOTORSPORT NEWSROOM */

const newsStories = [
  {
    id: "gsrc-lineup",
    date: "30 SEPTEMBER 2026",
    category: "2026 LIVERY",
    image: "images/news/gsrc-lineup.png",
    headline: "104 Motorsport reveals its 3-car line-up for the 2026 D GSRC championship",
    summary: "Backed by the best, the livery is on point.",
    paragraphs: [
      "104 Motorsport is proud to reveal our 2026 D livery.",
      "For another season, the team will hit the track in a design created and produced by Index Media, who have once again brought the 104 Motorsport vision to life. The new livery is a reflection of where this team is heading. Bold, Aggressive and ready to race. Alongside Index Media, we’re proud to have trophi.ai stepping up as one of our two major sponsors for the 2026 D season. Their support has helped make this season possible and played a major part in getting the team back on the grid. We’re also incredibly grateful to Dubby for continuing to support 104 Motorsport throughout the season. Every one of our partners plays a part in helping this team move forward and we’re proud to have them along for the ride. With Index Media, trophi.ai and Dubby behind us, the cars are ready, the team is ready and the 2026 D season is officially underway. New livery. New season. Same fight. Let’s go racing."
    ]
  },
  {
    id: "bathurst-1000",
    date: "03 OCTOBER 2026",
    category: "RACE REPORT",
    image: "images/news/bathurst-1000.png",
images: [
  "images/news/bathurst-1000.png",
  "images/news/bathurst-1000-2.png",
  "images/news/bathurst-1000-3.png",
  "images/news/bathurst-1000-4.png"
],
    headline: "Bathurst 1000 2026",
    summary: "104 Motorsport ran two cars in the official iRacing Bathurst 1000. How did they go?",
    paragraphs: [
      "104 Motorsport took on the official iRacing Bathurst 1000 with two entries.",
      "What a day at the Mountain! 🏁 Car 104 started strong with Jackson securing pole before Hayden took the opening stint. After fighting through the field, strong pace and strategy saw the pair reclaim P1 and build a comfortable lead. Despite a spin, drive-through penalty and PC disconnect, the team fought back, with Jackson putting in an incredible double stint to close the gap and eventually take the lead after an incident for the race leader. Jackson brought it home to secure an unforgettable Bathurst 1000 victory! 🏆 Car 892 also delivered a strong performance, with Colby qualifying P5 before both Colby and Bryce put together consistent, error-free stints. Despite a pit limiter penalty costing valuable time, the pair stayed focused, showed great pace and teamwork, and brought home plenty of positives after a huge day of racing. A massive effort from all four drivers, with weeks of preparation paying off. Thank you to everyone involved! "
    ]
  },
  {
    id: "driver-signings",
    date: "05 OCTOBER 2026",
    category: "TEAM UPDATE",
    image: "images/news/driver-signings.png",
    headline: "New driver signings",
    summary: "104 Motorsport is proud to be running six cars for the 2026 D GSRC Supercars championship.",
    paragraphs: [
      "104 Motorsport is preparing to field six cars in the 2026 D GSRC Supercars championship.",
      "104 Motorsport is proud to announce that the team will be expanding to six full time cars for the 2026 D GSRC Supercars Championship. Ben and Craig will both join the team on one season contracts, while Colby has also committed to a full season with 104 Motorsport following an impressive co-driver performance alongside Bryce at the Iracing Bathurst 1000. With six full-time entries on the grid, the team is excited to welcome the new drivers and see what they can achieve behind the wheel of a 104 Motorsport car throughout the 2026 D season.."
    ]
  },
  {
    id: "matt-tribute",
    date: "14 OCTOBER 2026",
    category: "SPECIAL TRIBUTE",
    image: "images/news/matt-tribute.png",
    headline: "Livery honouring Matt",
    summary: "A special tribute livery in honour of Matt from Fishy Motorsport.",
    paragraphs: [
      "104 Motorsport has created a special tribute livery in honour of Matt from Fishy Motorsport.",
      "104 Motorsport is proud to unveil a special tribute livery honouring Matt from Fishy Motorsport, who recently passed away following his battle with cancer. Combining our signature teal and black design with Fishy Motorsport’s red colours and iconic fish emblem, this livery is a mark of respect and remembrance for Matt and the community he was part of. Our thoughts are with Matt’s family, friends and everyone at Fishy Motorsport during this difficult time. Forever #051"
    ]
  }
];

const newsGrid = document.getElementById("newsGrid");

if (newsGrid) {
  newsGrid.innerHTML = newsStories.map((story, index) => `
    <article class="news-card ${index === 0 ? "featured-news" : ""}"
      tabindex="0"
      role="button"
      data-news-id="${story.id}"
      aria-label="Read ${story.headline}">

      <div class="news-art">
        <img src="${story.image}" alt="${story.headline}" loading="lazy">
        <span class="news-category">${story.category}</span>
      </div>

      <div class="news-content">
        <p class="news-date">${story.date}</p>
        <h3>${story.headline}</h3>
        <p>${story.summary}</p>
        <span class="text-link">READ STORY <span>→</span></span>
      </div>
    </article>
  `).join("");

  const articleViewer = document.createElement("div");
  articleViewer.id = "newsArticleViewer";
  articleViewer.className = "news-article-viewer";
  articleViewer.hidden = true;

  articleViewer.innerHTML = `
  <div class="news-article-panel">

    <button class="news-article-close" aria-label="Close article">✕</button>

    <div class="news-photo-carousel">
      <button class="news-photo-prev" aria-label="Previous photo">❮</button>
      <img class="news-article-image" src="" alt="">
      <button class="news-photo-next" aria-label="Next photo">❯</button>
      <span class="news-photo-counter">1 / 1</span>
    </div>

    <div class="news-article-body">
      <p class="news-date"></p>
      <p class="news-article-category"></p>
      <h2 class="news-article-title"></h2>
      <div class="news-article-text"></div>
      <button class="button button-outline news-article-back">← BACK TO NEWS</button>
    </div>

  </div>
`;

  document.body.appendChild(articleViewer);

  function closeNewsArticle() {
    articleViewer.hidden = true;
    document.body.style.overflow = "";
  }

let currentArticleImages = [];
let currentArticleImageIndex = 0;

function updateArticlePhoto() {
  const image = articleViewer.querySelector(".news-article-image");

  image.src = currentArticleImages[currentArticleImageIndex];
  image.alt = "104 Motorsport news photo";

  articleViewer.querySelector(".news-photo-counter").textContent =
    `${currentArticleImageIndex + 1} / ${currentArticleImages.length}`;

  articleViewer.querySelector(".news-photo-prev").hidden =
    currentArticleImages.length <= 1;

  articleViewer.querySelector(".news-photo-next").hidden =
    currentArticleImages.length <= 1;
}

function openNewsArticle(story) {
  currentArticleImages = story.images || [story.image];
  currentArticleImageIndex = 0;

  updateArticlePhoto();

  articleViewer.querySelector(".news-date").textContent = story.date;
  articleViewer.querySelector(".news-article-category").textContent = story.category;
  articleViewer.querySelector(".news-article-title").textContent = story.headline;

  articleViewer.querySelector(".news-article-text").innerHTML =
    story.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join("");

  articleViewer.hidden = false;
  document.body.style.overflow = "hidden";
  articleViewer.querySelector(".news-article-close").focus();
}
articleViewer.querySelector(".news-photo-prev").addEventListener("click", () => {
  currentArticleImageIndex =
    (currentArticleImageIndex - 1 + currentArticleImages.length) % currentArticleImages.length;
  updateArticlePhoto();
});

articleViewer.querySelector(".news-photo-next").addEventListener("click", () => {
  currentArticleImageIndex =
    (currentArticleImageIndex + 1) % currentArticleImages.length;
  updateArticlePhoto();
});
  newsGrid.addEventListener("click", event => {
    const card = event.target.closest(".news-card");
    if (!card) return;

    const story = newsStories.find(item => item.id === card.dataset.newsId);
    if (story) openNewsArticle(story);
  });

  newsGrid.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") return;

    const card = event.target.closest(".news-card");
    if (!card) return;

    event.preventDefault();
    const story = newsStories.find(item => item.id === card.dataset.newsId);
    if (story) openNewsArticle(story);
  });

  articleViewer.querySelector(".news-article-close")
    .addEventListener("click", closeNewsArticle);

  articleViewer.querySelector(".news-article-back")
    .addEventListener("click", closeNewsArticle);

  articleViewer.addEventListener("click", event => {
    if (event.target === articleViewer) closeNewsArticle();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !articleViewer.hidden) {
      closeNewsArticle();
    }
  });
}

/* 104 MOTORSPORT - AUTOMATIC RACE CALENDAR */

(function () {
  if (typeof raceSchedule === "undefined") return;

  const calendarList = document.getElementById("calendarList");

  function getRaceDate(event) {
    return new Date(`${event.date}T${event.time || "23:59"}:00+11:00`);
  }

  function formatRaceDate(event) {
    return getRaceDate(event).toLocaleDateString("en-AU", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "Australia/Sydney"
    }).toUpperCase();
  }

  function updateCalendar(now, nextEvent) {
    if (!calendarList) return;

    calendarList.innerHTML = raceSchedule.map(event => {
      const completed = getRaceDate(event) <= now;
      const isNext = nextEvent && event.round === nextEvent.round;

      const status = completed ? "COMPLETED" : isNext ? "NEXT EVENT" : "UPCOMING";
      const rowClass = completed ? "complete" : isNext ? "upcoming" : "";

      return `
        <div class="race-row ${rowClass}">
          <span class="race-round">${event.round}</span>
          <div class="race-name">
            <h3>${event.track}</h3>
            <span>${event.type}</span>
          </div>
          <time>${formatRaceDate(event)}</time>
          <span class="race-status">${status}</span>
        </div>
      `;
    }).join("");
  }

  function updateNextEvent() {
    const now = new Date();
    const nextEvent = raceSchedule.find(event => getRaceDate(event) > now);
    const countdown = document.getElementById("countdown");

    updateCalendar(now, nextEvent);

    if (!nextEvent) {
      document.getElementById("eventRound").textContent = "SEASON FINISHED";
      document.getElementById("eventTrack").textContent = "2026 D CHAMPIONSHIP";
      document.getElementById("eventType").textContent = "THANK YOU FOR THE SUPPORT";
      document.getElementById("eventName").textContent = "See you next season";
      document.getElementById("eventDate").textContent = "2026 D SEASON COMPLETE";
      document.getElementById("eventIndex").textContent = "SEASON COMPLETE";
      countdown.hidden = true;
      return;
    }

    const target = getRaceDate(nextEvent);
    const distance = target - now;

    document.getElementById("eventRound").textContent = "ROUND " + nextEvent.round;
    document.getElementById("eventTrack").textContent = nextEvent.track.toUpperCase();
    document.getElementById("eventType").textContent = "GSRC 2026 D • " + nextEvent.type.toUpperCase();
    document.getElementById("eventName").textContent = nextEvent.track;
    document.getElementById("eventIndex").textContent = "ROUND " + nextEvent.round + " / RACE WEEK";

    const dateText = target.toLocaleDateString("en-AU", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: "Australia/Sydney"
    }).toUpperCase();

    const timeText = target.toLocaleTimeString("en-AU", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "Australia/Sydney"
    }).toUpperCase();

    document.getElementById("eventDate").textContent = dateText + " • " + timeText;

    countdown.hidden = false;

    document.getElementById("days").textContent =
      String(Math.floor(distance / 86400000)).padStart(2, "0");

    document.getElementById("hours").textContent =
      String(Math.floor((distance % 86400000) / 3600000)).padStart(2, "0");

    document.getElementById("minutes").textContent =
      String(Math.floor((distance % 3600000) / 60000)).padStart(2, "0");

    document.getElementById("seconds").textContent =
      String(Math.floor((distance % 60000) / 1000)).padStart(2, "0");
  }

  updateNextEvent();
  setInterval(updateNextEvent, 1000);
})();

