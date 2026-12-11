const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const daysOfWeek = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const today = new Date();

let currentDate = today.getDate();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

const dates = document.getElementsByClassName("days");
const monthHeading = document.querySelector(".month");
const weekDays = document.querySelector(".day-label");

let datePopup = document.getElementById("datePopup");
const closePopup = document.getElementById("closePopup");

const eventTitle = document.getElementById("title");
const eventColor = document.getElementById("favcolor");
const selectedDate = document.getElementById("selectedDate");
const saveEvent = document.getElementById("saveEvent");

const editPopup = document.getElementById("editPopup");
const editEvent = document.getElementById("editEvent");
const deleteEvent = document.getElementById("deleteEvent");
const closeEditPopup = document.getElementById("closeEditPopup");

let events = JSON.parse(localStorage.getItem("events")) || [];

const renderDayLabel = () => {
  for (let i = 0; i < daysOfWeek.length; i++) {
    const newDay = document.createElement("div");
    const shortForm = daysOfWeek[i].slice(0, 3);
    newDay.innerHTML = shortForm.toUpperCase();
    newDay.className = "week";
    weekDays.append(newDay);
  }
};

//========================EMPTY SPACES===============================//

const createEmpty = (html) => {
  const emptyDiv = document.createElement("div");
  emptyDiv.className = "empty";
  emptyDiv.innerHTML = html;
  dates[0].append(emptyDiv);
  emptyDiv.addEventListener("click", () => {
    datePopup.showModal();
  });
};

const getEventEmoji = (title) => {
  title = title.toLowerCase();

  if (title.includes("birthday")) {
    return "🎂";
  } else if (title.includes("anniversary")) {
    return "💍";
  } else if (title.includes("wedding")) {
    return "💒";
  } else if (title.includes("graduation")) {
    return "🎓";
  } else if (title.includes("meeting")) {
    return "💼";
  } else if (title.includes("conference")) {
    return "🏢";
  } else if (title.includes("workshop")) {
    return "🤝";
  } else if (title.includes("webinar")) {
    return "💻";
  } else {
    return "📌";
  }
};

let selectedEventId = null;

//=================EVENT EMOJI======================//

const render = () => {
  dates[0].replaceChildren();
  monthHeading.innerHTML = `${months[currentMonth]} ${currentYear}`;
  const totalDaysOfMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
  const prevMonthLastDate = new Date(currentYear, currentMonth, 0).getDate();
  const lastDayIndex = new Date(currentYear, currentMonth + 1, 0).getDay();

  //===================PREVIOUS MONTH======================//

  for (i = 0; i < firstDayIndex; i++)
    createEmpty(prevMonthLastDate - firstDayIndex + i + 1);

  //=================CURRENT MONTH=========================//

  for (let i = 1; i <= totalDaysOfMonth; i++) {
    const newDiv = document.createElement("div");
    newDiv.innerHTML = i;
    newDiv.className = "date";

    let dateText = `${i} ${months[currentMonth]} ${currentYear}`;

    let savedEvents = events.filter((event) => event.date === dateText);

    savedEvents.forEach((event) => {
      let eventDiv = document.createElement("div");
      console.log(event.title);

      eventDiv.innerHTML = event.title;
      eventDiv.style.backgroundColor = event.color;
      eventDiv.className = "event";

      eventDiv.addEventListener("click", (e) => {
        e.stopPropagation();

        selectedEventId = event.id;

        editPopup.showModal();
      });

      const emoji = document.createElement("span");
      emoji.innerHTML = getEventEmoji(event.title);
      newDiv.append(emoji);

      newDiv.append(eventDiv);
    });

    newDiv.addEventListener("click", () => {
      selectedDate.innerHTML = `${i} ${months[currentMonth]} ${currentYear}`;

      datePopup.showModal();
    });

    if (
      i === currentDate &&
      currentMonth === today.getMonth() &&
      currentYear === today.getFullYear()
    )
      newDiv.style = "color: white; background-color: gray;";

    dates[0].append(newDiv);
  }

  //===================NEXT MONTH==================//

  for (let i = 0; i < 6 - lastDayIndex; i++) createEmpty(i + 1);
};

//=================CLOSE POPUP======================//

closePopup.addEventListener("click", () => {
  datePopup.close();
});

closeEditPopup.addEventListener("click", () => {
  editPopup.close();
});

//=================DELETE EVENT======================//

deleteEvent.addEventListener("click", () => {
  events = events.filter((event) => {
    return event.id !== selectedEventId;
  });

  localStorage.setItem("events", JSON.stringify(events));
  editPopup.close();
  render();
});

//=======================SAVE EVENT=====================//

saveEvent.addEventListener("click", () => {
  if (eventTitle.value.trim() === "") {
    alert("Please enter an event title");
    return;
  }

  let newEvent = {
    id: Date.now(),
    date: selectedDate.innerHTML,
    title: eventType.value,
    color: eventColor.value,
  };

  events.push(newEvent);

  localStorage.setItem("events", JSON.stringify(events));

  datePopup.close();

  eventTitle.value = "";

  render();
});

//=======================ARROWS=====================//

const prev = () => {
  currentMonth--;

  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }

  render();
};

const next = () => {
  currentMonth++;

  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }

  render();
};

renderDayLabel();
render();
