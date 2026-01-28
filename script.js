const display = document.getElementById("display");
const historyList = document.getElementById("historyList");

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    const expression = display.value;
    const result = eval(expression);
    addToHistory(expression + " = " + result);
    display.value = result;
  } catch {
    display.value = "Error";
  }
}

function addToHistory(text) {
  const li = document.createElement("li");
  li.textContent = text;
  historyList.prepend(li);
}

function clearHistory() {
  historyList.innerHTML = "";
}