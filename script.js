
var count = 0;

function updateDisplay() {
  document.getElementById("countDisplay").innerHTML = count;
}

function increaseCount() {
  count = count + 1;
  updateDisplay();
}

function decreaseCount() {
  count = count - 1;
  updateDisplay();
}

function resetCount() {
  count = 0;
  updateDisplay();
}
