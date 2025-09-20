let currentInput = "0";
let previousInput = "";
let operator = "";
let waitingForOperand = false;

const display = document.getElementById("display");
const history = document.getElementById("history");

function updateDisplay() {
  display.textContent = currentInput;
  display.classList.remove("error");
}

function updateHistory() {
  if (previousInput && operator) {
    history.textContent = `${previousInput} ${getOperatorSymbol(operator)}`;
  } else {
    history.textContent = "";
  }
}

function getOperatorSymbol(op) {
  switch (op) {
    case "+":
      return "+";
    case "-":
      return "−";
    case "*":
      return "×";
    case "/":
      return "÷";
    default:
      return op;
  }
}

function inputNumber(num) {
  if (waitingForOperand) {
    currentInput = num;
    waitingForOperand = false;
  } else {
    currentInput = currentInput === "0" ? num : currentInput + num;
  }
  updateDisplay();
}

function inputDecimal() {
  if (waitingForOperand) {
    currentInput = "0.";
    waitingForOperand = false;
  } else if (currentInput.indexOf(".") === -1) {
    currentInput += ".";
  }
  updateDisplay();
}

function inputOperator(nextOperator) {
  const inputValue = parseFloat(currentInput);

  if (previousInput === "") {
    previousInput = currentInput;
  } else if (operator) {
    const currentValue = parseFloat(previousInput) || 0;
    const newValue = performCalculation(currentValue, inputValue, operator);

    currentInput = String(newValue);
    previousInput = currentInput;
    updateDisplay();
  }

  waitingForOperand = true;
  operator = nextOperator;
  updateHistory();
}

function performCalculation(firstOperand, secondOperand, operator) {
  switch (operator) {
    case "+":
      return firstOperand + secondOperand;
    case "-":
      return firstOperand - secondOperand;
    case "*":
      return firstOperand * secondOperand;
    case "/":
      if (secondOperand === 0) {
        throw new Error("Division by zero");
      }
      return firstOperand / secondOperand;
    default:
      return secondOperand;
  }
}

function calculate() {
  const inputValue = parseFloat(currentInput);

  if (previousInput !== "" && operator) {
    try {
      const currentValue = parseFloat(previousInput) || 0;
      const newValue = performCalculation(currentValue, inputValue, operator);

      history.textContent = `${previousInput} ${getOperatorSymbol(
        operator
      )} ${currentInput} =`;
      currentInput = String(newValue);
      previousInput = "";
      operator = "";
      waitingForOperand = true;
      updateDisplay();
    } catch (error) {
      currentInput = "Error";
      display.classList.add("error");
      display.textContent = currentInput;
      previousInput = "";
      operator = "";
      waitingForOperand = true;
    }
  }
}

function clearAll() {
  currentInput = "0";
  previousInput = "";
  operator = "";
  waitingForOperand = false;
  updateDisplay();
  updateHistory();
}

function clearEntry() {
  currentInput = "0";
  updateDisplay();
}

function backspace() {
  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = "0";
  }
  updateDisplay();
}

// Keyboard support
document.addEventListener("keydown", function (event) {
  const key = event.key;

  // Prevent default behavior for calculator keys
  if (/[0-9+\-*/.=]|Enter|Escape|Backspace/.test(key)) {
    event.preventDefault();
  }

  // Find and highlight the corresponding button
  const button =
    document.querySelector(`button[data-key="${key}"]`) ||
    document.querySelector(`button[data-key="Enter"]`);

  if (button) {
    button.classList.add("btn-pressed");
    setTimeout(() => button.classList.remove("btn-pressed"), 100);
  }

  // Handle different key types
  if (/[0-9]/.test(key)) {
    inputNumber(key);
  } else if (key === ".") {
    inputDecimal();
  } else if (key === "+") {
    inputOperator("+");
  } else if (key === "-") {
    inputOperator("-");
  } else if (key === "*") {
    inputOperator("*");
  } else if (key === "/") {
    inputOperator("/");
  } else if (key === "=" || key === "Enter") {
    calculate();
  } else if (key === "Escape") {
    clearAll();
  } else if (key === "Backspace") {
    backspace();
  }
});

// Initialize display
updateDisplay();
