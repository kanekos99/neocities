const calendar = document.getElementById("calendar");
const modalTitle = document.getElementById("modal-title");
const day0Content = document.getElementById("day-0");

const app = {
  init: function () {
    loadContent();
  },
};

function loadContent() {
  const changelogScriptPath = "scripts/days.js";
  const changelogScript = document.createElement("script");
  changelogScript.src =
    changelogScriptPath + "?nocache=" + new Date().getTime();
  changelogScript.async = true;
  document.head.appendChild(changelogScript);
  changelogScript.onload = function () {
    loadDays();
  };
}

function loadDays() {
  for (let i = 1; i <= 24; i++) {
    let dayNum;
    if (i < 10) {
      dayNum = "0" + i;
    } else {
      dayNum = i;
    }

    const stringDate = "2026-12-" + dayNum + "T00:00:00";
    const boxDate = new Date(stringDate);

    const currentDate = new Date();

    let dayHTML = "";
    if (boxDate < currentDate) {
      dayHTML = `
        <div class="day-box shadow" 
            data-bs-toggle="modal"
            data-bs-target="#contentModal"
            onclick="showModalContent(${i});
        ">${i}</div>
        `;
    } else {
      dayHTML = `
        <div class="day-box shadow disabled">${i}</div>
        `;
    }

    calendar.insertAdjacentHTML("beforeend", dayHTML);
  }
}

function showModalContent(dayNum) {
  let modalTitleHTML = "";
  if (days[dayNum - 1]) {
    modalTitleHTML = "Day " + dayNum + ": " + days[dayNum - 1];
  } else {
    modalTitleHTML = "Day " + dayNum + ": " + "Coding in progress...";
  }
  modalTitle.innerHTML = modalTitleHTML;

  const dayContentId = "day-" + dayNum;
  const dayContent = document.getElementById(dayContentId);
  if (dayContent) {
    dayContent.style.display = "block";
  } else {
    day0Content.style.display = "block";
  }
}

const contentModal = document.getElementById("contentModal");

contentModal.addEventListener("hidden.bs.modal", function () {
  const dayContentArray = document.querySelectorAll(".day-content");
  dayContentArray.forEach((dayContent) => {
    dayContent.style.display = "none";
  });
});

app.init();
