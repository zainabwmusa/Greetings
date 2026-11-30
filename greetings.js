const h1 = document.getElementById("h1");
const username = document.getElementById("username");
const p1 = document.getElementById("p1");

function submit() {
  const name = username.value.trim();

  const now = new Date();
  const hour = now.getHours();

  let greeting;

  if (name === "") {
    p1.textContent = "*please enter your username*";
    p1.style.color = "green";
    h1.textContent = "";
    return;
  }  else if (hour >= 5 && hour < 12) {
    greeting = "Good Morning";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon";
  } else if (hour >= 17 && hour < 21) {
    greeting = "Good Evening";
  } else {
    greeting = "Good Night";
  }

  let currentDate = new Date();
  const exactTime = currentDate.getHours();
  const exactTime1 = currentDate.getMinutes();

  p1.textContent = "";
  h1.textContent = `${greeting}, ${name}! The exact time is ${exactTime} : ${exactTime1}.`;
  h1.style.color = "white";
}
