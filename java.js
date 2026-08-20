let currentNumber = "0";
let previousNumber = "";
let operator = "";

const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");


function updateDisplay() {

    currentDisplay.textContent = currentNumber;

    if (operator !== "") {
        previousDisplay.textContent =
            previousNumber + " " + operator;
    } else {
        previousDisplay.textContent = "";
    }
}


function appendNumber(number) {

    if (currentNumber === "0") {
        currentNumber = number;
    } else {
        currentNumber += number;
    }

    updateDisplay();
}


function appendDecimal() {

    if (!currentNumber.includes(".")) {
        currentNumber += ".";
    }

    updateDisplay();
}


function chooseOperator(selectedOperator) {

    if (operator !== "") {
        calculate();
    }

    previousNumber = currentNumber;
    operator = selectedOperator;
    currentNumber = "0";

    updateDisplay();
}


function calculate() {

    if (operator === "" || previousNumber === "") {
        return;
    }

    let firstNumber = parseFloat(previousNumber);
    let secondNumber = parseFloat(currentNumber);

    let result;


    if (operator === "+") {

        result = firstNumber + secondNumber;

    } else if (operator === "-") {

        result = firstNumber - secondNumber;

    } else if (operator === "*") {

        result = firstNumber * secondNumber;

    } else if (operator === "/") {

        if (secondNumber === 0) {
            currentNumber = "Error";
            previousNumber = "";
            operator = "";

            updateDisplay();

            return;
        }

        result = firstNumber / secondNumber;
    }


    currentNumber = String(result);

    previousNumber = "";
    operator = "";

    updateDisplay();
}


function clearDisplay() {

    currentNumber = "0";
    previousNumber = "";
    operator = "";

    updateDisplay();
}


function deleteNumber() {

    if (currentNumber.length === 1) {

        currentNumber = "0";

    } else {

        currentNumber = currentNumber.slice(0, -1);

    }

    updateDisplay();
}


function percentage() {

    currentNumber =
        String(parseFloat(currentNumber) / 100);

    updateDisplay();
}