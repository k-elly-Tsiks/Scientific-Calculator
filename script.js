let history = [];       // stores all results
let historyIndex = -1;  // how far back we haveve gone (-1 = most recent)

// adds characters to display
function addToDisplay(value) {
  document.getElementById("display").value += value;
}

// cleara everything
function clearDisplay() {
  document.getElementById("display").value = "";
}

// deletes last character
function deleteLast() {
  const display = document.getElementById("display");
  display.value = display.value.slice(0, -1);
}

// converts degrees to radians
function toRadians(degrees) {
  return degrees * (Math.PI / 180);
}

// calculates and store result
function calculate() {
  let input = document.getElementById("display").value;

  try {
    // replaces functions with JavaScript Math equivalents
    input = input.replace(/sin\(([^)]+)\)/g, (_, val) => Math.sin(toRadians(eval(val))));
    input = input.replace(/cos\(([^)]+)\)/g, (_, val) => Math.cos(toRadians(eval(val))));
    input = input.replace(/tan\(([^)]+)\)/g, (_, val) => Math.tan(toRadians(eval(val))));
    input = input.replace(/log\(([^)]+)\)/g, (_, val) => Math.log10(eval(val)));
    input = input.replace(/√\(([^)]+)\)/g, (_, val) => Math.sqrt(eval(val)));
    input = input.replace(/(\d+)\^(\d+)/g, (_, base, exp) => Math.pow(base, exp));
    input = input.replace(/exp\(([^)]+)\)/g, (_, val) => Math.exp(eval(val)));

    const result = eval(input);

    // saves to history
    history.push(result);
    historyIndex = -1; // Reset so next Back starts from the end

    // displays the result
    document.getElementById("display").value = result;
  } catch {
    document.getElementById("display").value = "Error";
  }
}

// gos back to previous result
function recallPrevious() {
  // does not go past oldest result
  if (history.length === 0) return;

  // moves back in history if possible
  if (Math.abs(historyIndex - 1) <= history.length) {
    historyIndex--;
    const index = history.length + historyIndex;
    document.getElementById("display").value = history[index];
  }
}

// toggles light/dark theme
function toggleTheme() {
  document.body.classList.toggle("dark-mode");
}




