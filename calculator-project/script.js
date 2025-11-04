// Display and button setup
let display = document.getElementById("display");
let buttons = document.querySelectorAll(".btn");
let themeToggle = document.getElementById("themeToggle");

// Add click event for all buttons
buttons.forEach(button => {
  button.addEventListener("click", (e) => {
    let value = e.target.innerText;

    if (value === "AC") {
      display.value = "";
    } 
    else if (value === "⌫") {
      display.value = display.value.slice(0, -1);
    }
    else if (value === "=") {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = "Error";
      }
    } 
    else if (value === "x²") {
      if (display.value !== "") {
        display.value = Math.pow(display.value, 2);
      }
    } 
    else {
      display.value += value;
    }
  });
});

// 🧠 Keyboard input support
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (!isNaN(key) || "+-*/.%".includes(key)) {
    display.value += key;
  } else if (key === "Enter") {
    try {
      display.value = eval(display.value);
    } catch {
      display.value = "Error";
    }
  } else if (key === "Backspace") {
    display.value = display.value.slice(0, -1);
  } else if (key === "Escape") {
    display.value = "";
  }
});

// 🌙 Theme Toggle (Dark/Light Mode)
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeToggle.innerText = 
    document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});
