let time = 0;
let interval = null;

function start() {
  if (interval !== null) return;

  interval = setInterval(() => {
    time++;

    let hours = Math.floor(time / 3600); 
    let minutes = Math.floor((time % 3600) / 60);
    let seconds = time % 60;

    let formatted =
      String(hours).padStart(2, '0') + ":" +
      String(minutes).padStart(2, '0') + ":" +
      String(seconds).padStart(2, '0');

    document.getElementById("display").innerText = formatted;

  }, 1000);
}

function stop() {
  clearInterval(interval);
  interval = null;
}

function reset() {
  stop();
  time = 0;
  document.getElementById("display").innerText = "00:00:00";
}


let isDark = false;
const toggle = document.getElementById("toggle");
toggle.onclick = function () {

    isDark = !isDark;
    if (isDark) {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "black";
    } else {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
    }

};
const circle = document.getElementById("circle");

toggle.onclick = function () {

    isDark = !isDark;

    if (isDark) {
        document.body.style.backgroundColor = "black";
        circle.style.transform = "translateX(30px)";
    } else {
        document.body.style.backgroundColor = "white";
        circle.style.transform = "translateX(0px)";
    }

};
