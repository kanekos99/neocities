const changeLogBox_ID = "#changelog";
const changelogBox = $(changeLogBox_ID);

const toDoBox_ID = "#todo-list";
const toDoBox = $(toDoBox_ID);

const sortabeletodo = document.getElementById("todo-list");

//announcements - latest change logs
const announcementChangeLogDate = document.getElementById(
  "announce-changelog-date",
);
const announcementChangeLogText = document.getElementById(
  "announce-changelog-text",
);

//announcements - other announcements
const announcementOthersDate = document.getElementById("announce-other-date");
const announcementOthersText = document.getElementById("announce-other-text");

// art showcase
const featuredArtGallery = document.getElementById("featured-art-gallery");
const latestArtGallery = document.getElementById("latest-art-gallery");
const modalImg = document.getElementById("modal-image");
const blogPostsContainer = document.getElementById("notice-posts-container");

const app = {
  init: function () {
    console.log("Hello world :)");
    loadSiteUpdates();
    loadLatestArt();
    loadBlogPosts();
  },
};

app.init();

function loadSiteUpdates() {
  const changelogScriptPath = "home/scripts/changelog.js";
  const changelogScript = document.createElement("script");
  changelogScript.src =
    changelogScriptPath + "?nocache=" + new Date().getTime();
  changelogScript.async = true;
  document.head.appendChild(changelogScript);
  changelogScript.onload = function () {
    loadChangelog();
    loadToDo();
    loadAnnoucements();
    loadOtherNews();
    loadFeaturedArt();
  };
}

function loadChangelog() {
  changelog.forEach((log, index) => {
    let statusLogHTML = `
      <p class="home-text update-text">
        <span class="update-text-date">${log.date}</span>
        <i class="fa fa-angle-double-right me-1" aria-hidden="true"></i>
        ${log.status}
      </p>
    `;

    if (index < changelog.length - 1) {
      statusLogHTML += `<hr class="dotted-divider-2" />`;
    }

    changelogBox.append(statusLogHTML);
  });
}

function loadToDo() {
  todo.forEach((item) => {
    if (item.status !== "completed") {
      let toDoItemHTML =
        `                      
        <li class="list-group-item" draggable="true">
          <div class="row align-items-start pe-2">
            <div class="col-3 checkbox-col">
              <img src="./home/assets/thumbtack.png" class="list-thumbtack">
            </div>
            <div class="col-9 todo-col">
              ` +
        item.label +
        `
            </div>
          </div>
        </li>`;
      toDoBox.append(toDoItemHTML);
    }
  });
}

function loadAnnoucements() {
  announcementChangeLogDate.innerHTML = changelog[0].date;
  announcementChangeLogText.innerHTML = changelog[0].status;
}

function loadOtherNews() {
  if (otherNews[0]) {
    announcementOthersDate.innerHTML = otherNews[0].date;
    announcementOthersText.innerHTML = otherNews[0].status;
  } else {
    announcementOthersText.innerHTML = "No other annoucements right now!";
  }
}

function loadFeaturedArt() {
  featuredArt.forEach((image) => {
    const imageHTML = `
      <div class="notice-art-thumbnail">
        <img
          class="notice-art-img"
          src="${image}"
          loading="lazy"
          onclick="showImage(this)"
          data-bs-toggle="modal"
          data-bs-target="#galleryModal"
        />
      </div>
    `;
    featuredArtGallery.insertAdjacentHTML("beforeend", imageHTML);
  });
}

function loadLatestArt() {
  const latestArtScriptPath =
    "https://kanekos99.github.io/sketch-gallery/scripts/images.js";
  const latestArtScript = document.createElement("script");
  latestArtScript.src =
    latestArtScriptPath + "?nocache=" + new Date().getTime();
  latestArtScript.async = true;
  document.head.appendChild(latestArtScript);
  latestArtScript.onload = function () {
    sketch_images.slice(0, 3).forEach((image) => {
      const baseUrl = "https://kanekos99.github.io/sketch-gallery";
      const imageUrl = image.replace(/^\./, baseUrl);

      const imageHTML = `
      <div class="notice-art-thumbnail">
        <img
          class="notice-art-img"
          src="${imageUrl}"
          loading="lazy"
          onclick="showImage(this)"
          data-bs-toggle="modal"
          data-bs-target="#galleryModal"
        />
      </div>
    `;
      latestArtGallery.insertAdjacentHTML("beforeend", imageHTML);
    });
  };
}

function showImage(image) {
  modalImg.style.display = "none";
  modalImg.src = image.src;

  modalImg.onload = function () {
    modalImg.style.display = "block";
  };
}

function loadBlogPosts() {
  const latestBlogScriptPath =
    "https://kanekos.neocities.org/blog/blog-posts-summary.js";
  const latestBlogScript = document.createElement("script");
  latestBlogScript.src =
    latestBlogScriptPath + "?nocache=" + new Date().getTime();
  latestBlogScript.async = true;
  document.head.appendChild(latestBlogScript);
  latestBlogScript.onload = function () {
    blog_posts.slice(0, 3).forEach((post) => {
      const postDate = post.date.split("T")[0];

      const postHTML = `
      <div class="notice-post">
        <p>
          <span class="notice-post-date">${postDate}</span>
          <i
            class="fa fa-angle-double-right me-1"
            aria-hidden="true"
          ></i>
          <a
            href="https://kanekos.neocities.org${post.url}"
            class="notice-post-title"
            >${post.title}</a
          >
          <span>
            - ${post.description}
          </span>
        </p>
      </div>
    `;
      blogPostsContainer.insertAdjacentHTML("beforeend", postHTML);
    });
  };
}

new Sortable(sortabeletodo, {
  animation: 150,
});
