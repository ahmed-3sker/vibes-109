// ===== Room 109 - tiny JavaScript (all optional) =====

// 1) Dark / light mode toggle (remembers your choice)

var btn = document.getElementById("theme-btn");
try {
  var savedTheme = localStorage.getItem("room109-theme");
  if (savedTheme === "light") document.body.classList.add("light");
  else document.body.classList.add("dark");
} catch (e) {
  document.body.classList.add("dark");
}
function updateIcon() {
  if (btn) btn.textContent = document.body.classList.contains("light") ? "🌙" : "☀️";
}
updateIcon();
if (btn) {
  btn.addEventListener("click", function () {
    var isLight = document.body.classList.contains("light");
    document.body.classList.remove("light", "dark");
    document.body.classList.add(isLight ? "dark" : "light");
    try {
      localStorage.setItem("room109-theme", isLight ? "dark" : "light");
    } catch (e) {}
    updateIcon();
  });
}

// 2) Live clock (Cairo time)
var clock = document.getElementById("clock");
function tick() {
  if (!clock) return;
  clock.textContent = new Date().toLocaleString("en-GB", {
    timeZone: "Africa/Cairo", weekday: "long", day: "numeric",
    month: "long", hour: "2-digit", minute: "2-digit"
  });
}
tick();
setInterval(tick, 30000);

// 3) Countdown to New Year 2027
var cd = document.getElementById("countdown");
if (cd) {
  var diff = new Date("2027-01-01T00:00:00") - new Date();
  cd.textContent = Math.max(0, Math.ceil(diff / 86400000));
}

// 4) Football quiz
var questions = [
  { q: "How many players does one football team have on the pitch?", a: ["9", "11", "12"], c: 1 },
  { q: "How long is a normal football match (without extra time)?", a: ["80 minutes", "90 minutes", "100 minutes"], c: 1 },
  { q: "Which country hosted the 2022 FIFA World Cup?", a: ["Qatar", "Russia", "Brazil"], c: 0 },
  { q: "What colour card sends a player off the pitch?", a: ["Yellow", "Red", "Blue"], c: 1 },
  { q: "Who won the 2022 FIFA World Cup?", a: ["France", "Argentina", "Croatia"], c: 1 }
];
var qi = 0, score = 0;
var box = document.getElementById("quiz-box");
function showQuestion() {
  if (!box) return;
  if (qi >= questions.length) {
    box.innerHTML = "<h3>Finished! 🏆</h3><p>Your score: <b>" + score + " / " + questions.length + "</b></p>" +
      "<button class='btn' id='again'>Play again</button>";
    document.getElementById("again").onclick = function () { qi = 0; score = 0; showQuestion(); };
    return;
  }
  var item = questions[qi];
  var html = "<p><b>Question " + (qi + 1) + " of " + questions.length + "</b></p><h3>" + item.q + "</h3>";
  item.a.forEach(function (text, i) {
    html += "<button class='opt' data-i='" + i + "'>" + text + "</button>";
  });
  html += "<div id='quiz-result'></div>";
  box.innerHTML = html;
  var opts = box.querySelectorAll(".opt");
  opts.forEach(function (o) {
    o.addEventListener("click", function () {
      var picked = Number(o.getAttribute("data-i"));
      opts.forEach(function (x) { x.disabled = true; });
      opts[item.c].classList.add("right");
      if (picked === item.c) { score++; document.getElementById("quiz-result").textContent = "Correct! ✅"; }
      else { o.classList.add("wrong"); document.getElementById("quiz-result").textContent = "Not quite ❌"; }
      setTimeout(function () { qi++; showQuestion(); }, 1200);
    });
  });
}
showQuestion();

// 5) Random motivation button
var quotes = [
  "Train hard, study harder.",
  "Small steps every day beat big plans someday.",
  "Code like Ahmed, think like a scientist, play like a team.",
  "Discipline wins matches and exams.",
  "Room 109: where ideas and goals both get scored."
];
var qbtn = document.getElementById("quote-btn");
var qtxt = document.getElementById("quote-text");
if (qbtn && qtxt) {
  qbtn.addEventListener("click", function () {
    qtxt.textContent = quotes[Math.floor(Math.random() * quotes.length)];
  });
}
