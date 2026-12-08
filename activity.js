// Weekly activity levels from the public GitHub contribution calendar.
const weeks = [
  "0201000",
  "0100011",
  "0011110",
  "3211124",
  "2100000",
  "0000000",
  "0000000",
  "0000100",
  "0010101",
  "1100000",
  "1002211",
  "1211012",
  "0000001",
  "3011111",
  "0000100",
  "0000000",
  "0000023",
  "1040000",
  "0001112",
  "3121302",
  "2210212",
  "1121101",
  "2112200",
  "0000000",
  "0000000",
  "0000000",
  "0000000",
  "0000000",
  "0000002",
  "0010011",
  "0110000",
  "0000100",
  "0000110",
  "2122100",
  "1101100",
  "1111000",
  "2000000",
  "0000000",
  "0000000",
  "0000000",
  "0000000",
  "0000000",
  "0000000",
  "0000000",
  "0000000",
  "0010010",
  "0000000",
  "0000111",
  "1111001",
  "1110010",
  "0111110",
  "1111412",
  "101----",
];

const calendar = document.querySelector(".calendar");
const cells = document.createDocumentFragment();

for (const week of weeks) {
  const column = document.createElement("span");
  column.className = "week";
  for (const level of week) {
    const cell = document.createElement("i");
    cell.dataset.level = level;
    column.append(cell);
  }
  cells.append(column);
}

calendar.parentElement.style.setProperty("--weeks", weeks.length);
calendar.append(cells);
calendar.hidden = false;
document.querySelector(".months").hidden = false;
document.querySelector(".legend").hidden = false;

const sectionLinks = [...document.querySelectorAll(".topbar nav a")];
function markSection() {
  const hash = location.hash || "#intro";
  const section = hash.startsWith("#work-") ? "#projects" : hash;
  for (const link of sectionLinks) {
    if (link.hash === section) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

window.addEventListener("hashchange", markSection);
markSection();
