const wedding = {
  bride: "Яна",
  groom: "Дамир",
  date: "2026-07-30T16:00:00+07:00",
  timeline: [
    {
      time: "15:30",
      title: "Сбор гостей",
      icon: "1.png",
    },
    {
      time: "16:00",
      title: "Церемония",
      text: "бракосочетания",
      icon: "2.svg",
    },
    {
      time: "16:30",
      title: "Фотосессия",
      text: "с гостями",
      icon: "3.png",
    },
    {
      time: "17:00",
      title: "Праздничный",
      text: "банкет",
      icon: "4.svg",
    },
  ],
  guestInfo: [
    {
      icon: "1",
      title: "Место встречи",
      text: "Территория Маинское лесничество, 10, рп. Майна, Саяногорск городской округ, Республика Хакасия.",
      map: {
        yandex: "https://yandex.ru/maps/?text=Территория%20Маинское%20лесничество%2010%20Майна",
        google:
          "https://www.google.com/maps/search/?api=1&query=Территория+Маинское+лесничество+10+Майна",
      },
    },
    {
      icon: "2",
      title: "Дресс-код",
      text: "Для нас самое главное — ваше присутствие. Но мы будем особенно рады, если вы поддержите спокойную природную палитру праздника.",
      dresscode: {
        commonLabel: "Общие цвета",
        commonNote:
          "Эти 6 оттенков подходят для девушек. Мужчины тоже могут выбрать любой из них.",
        commonColors: [
          { name: "Шоколадный", color: "#5b3a2e" },
          { name: "Карамельный", color: "#a57c5f" },
          { name: "Бежевый", color: "#c9b6a2" },
          { name: "Оливковый", color: "#aeb09c" },
          { name: "Пудровый", color: "#efd8d6" },
          { name: "Шампань", color: "#f3e3a8" },
        ],
        menLabel: "Только для мужчин",
        menNote: "Мужчинам дополнительно можно выбрать белый или черный.",
        menColors: [
          { name: "Черный", color: "#1a0d0b" },
          { name: "Белый", color: "#f5f5f5", outline: true },
        ],
      },
    },
    {
      icon: "3",
      title: "Пожалуйста, сообщите о присутствии до 10 июля любым удобным способом.",
    },
  ],
};

const weddingDate = new Date(wedding.date);
const monthNames = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];
const weekdays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((node) => {
    node.textContent = value;
  });
}

function formatDate(date) {
  return date.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function renderNames() {
  setText("[data-bride]", wedding.bride);
  setText("[data-groom]", wedding.groom);
  setText("[data-wedding-date-text]", formatDate(weddingDate));
}

function renderCalendar() {
  const calendar = document.querySelector("[data-calendar]");
  const year = weddingDate.getFullYear();
  const month = weddingDate.getMonth();
  const selectedDay = weddingDate.getDate();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = (firstDay.getDay() + 6) % 7;

  document.querySelector("[data-calendar-month]").textContent = monthNames[month];
  document.querySelector("[data-calendar-year]").textContent = year;
  calendar.innerHTML = "";

  weekdays.forEach((day) => {
    const cell = document.createElement("div");
    cell.className = "calendar__cell calendar__cell--weekday";
    cell.textContent = day;
    calendar.append(cell);
  });

  for (let i = 0; i < offset; i += 1) {
    const cell = document.createElement("div");
    cell.className = "calendar__cell calendar__cell--empty";
    calendar.append(cell);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const cell = document.createElement("div");
    cell.className = "calendar__cell";
    if (day === selectedDay) {
      cell.classList.add("calendar__cell--selected");
      cell.setAttribute("aria-label", `Дата свадьбы: ${day}`);
    }
    cell.textContent = day;
    calendar.append(cell);
  }
}

function renderCountdown() {
  const nodes = {
    days: document.querySelector("[data-countdown-days]"),
    hours: document.querySelector("[data-countdown-hours]"),
    minutes: document.querySelector("[data-countdown-minutes]"),
    seconds: document.querySelector("[data-countdown-seconds]"),
  };

  function update() {
    const difference = weddingDate.getTime() - Date.now();

    if (difference <= 0) {
      nodes.days.textContent = "00";
      nodes.hours.textContent = "00";
      nodes.minutes.textContent = "00";
      nodes.seconds.textContent = "00";
      return;
    }

    const seconds = Math.floor(difference / 1000);
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const restSeconds = seconds % 60;

    nodes.days.textContent = String(days).padStart(2, "0");
    nodes.hours.textContent = String(hours).padStart(2, "0");
    nodes.minutes.textContent = String(minutes).padStart(2, "0");
    nodes.seconds.textContent = String(restSeconds).padStart(2, "0");
  }

  update();
  window.setInterval(update, 1000);
}

function renderTimeline() {
  const timeline = document.querySelector("[data-timeline]");
  timeline.innerHTML = wedding.timeline
    .map(
      (item) => `
        <article class="timeline__item">
          <span class="timeline__icon" aria-hidden="true">
            <img class="timeline__icon-img" src="${item.icon}" alt="" />
          </span>
          <div>
            <time class="timeline__time">${item.time}</time>
            <h3 class="timeline__title">${item.title}</h3>
            ${item.caption ? `<p class="timeline__caption">${item.caption}</p>` : ""}
            ${item.text ? `<p class="timeline__text">${item.text}</p>` : ""}
          </div>
        </article>
      `,
    )
    .join("");
}

function renderMapActions(map) {
  if (!map) {
    return "";
  }

  return `
    <div class="map-actions">
      <a
        href="${map.yandex}"
        target="_blank"
        rel="noopener noreferrer"
        class="map-btn yandex"
        title="Открыть в Яндекс Картах"
      >
        Яндекс
      </a>
      <a
        href="${map.google}"
        target="_blank"
        rel="noopener noreferrer"
        class="map-btn google"
        title="Открыть в Google Maps"
      >
        Google
      </a>
    </div>
  `;
}

function renderDresscode(dresscode) {
  if (!dresscode) {
    return "";
  }

  const renderSwatches = (colors) =>
    colors
      .map(
        (item) => `
          <div class="dresscode-swatch">
            <span
              class="dresscode-swatch__dot${item.outline ? " dresscode-swatch__dot--outline" : ""}"
              style="background:${item.color}"
              aria-hidden="true"
            ></span>
            <span class="dresscode-swatch__label">${item.name}</span>
          </div>
        `,
      )
      .join("");

  return `
    <div class="dresscode-block">
      <section class="dresscode-group">
        <h4 class="dresscode-group__title">${dresscode.commonLabel}</h4>
        <p class="dresscode-group__note">${dresscode.commonNote}</p>
        <div class="dresscode-palette">
          ${renderSwatches(dresscode.commonColors)}
        </div>
      </section>
      <section class="dresscode-group">
        <h4 class="dresscode-group__title">${dresscode.menLabel}</h4>
        <p class="dresscode-group__note">${dresscode.menNote}</p>
        <div class="dresscode-palette dresscode-palette--compact">
          ${renderSwatches(dresscode.menColors)}
        </div>
      </section>
    </div>
  `;
}

function renderGuestInfo() {
  const guestInfo = document.querySelector("[data-guest-info]");
  guestInfo.innerHTML = wedding.guestInfo
    .map(
      (item) => `
        <article class="guest-card${!item.text && !item.map && !item.dresscode ? " guest-card--single" : ""}">
          <div class="guest-card__header">
            <span class="guest-card__icon" aria-hidden="true">${item.icon}</span>
            <div class="guest-card__title-wrap">
              <h3>${item.title}</h3>
              ${renderMapActions(item.map)}
            </div>
          </div>
          ${item.text ? `<p>${item.text}</p>` : ""}
          ${renderDresscode(item.dresscode)}
        </article>
      `,
    )
    .join("");
}

renderNames();
renderCalendar();
renderCountdown();
renderTimeline();
renderGuestInfo();
