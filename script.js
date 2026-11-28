let Screen = document.querySelector(".current")
let Buttons = document.querySelectorAll(".press")
let Expression = document.querySelector(".expression");

let firstNumber = null;
let operator = null;
let secondNumber = null;
let Result = null;
let isCalculated = false;
let operators = ["+", "-", "/", "X", "%"];


Buttons.forEach((button) => {
    button.addEventListener("click", () => {
        if (button.textContent === "C") {
            Screen.textContent = "0.00";
            Expression.textContent = "";

            firstNumber = null;
            operator = null;
            secondNumber = null;
            Result = null;
            isCalculated = false;
        }
        else if (button.textContent === "CE") {
            Screen.textContent = "0.00";
            secondNumber = null;
        }
        else if (operators.includes(button.textContent)) {
            if (isCalculated) {
                firstNumber = Result;
                secondNumber = null;
                isCalculated = false;
            }
            else {
                firstNumber = Number(Screen.textContent);
            }
            operator = button.textContent;
            Screen.textContent = "0.00";
            Expression.textContent = firstNumber + " " + operator;
        }
        else if (button.textContent === "=") {
            if (operator === null || secondNumber === null) {
                return
            }
            secondNumber = Number(Screen.textContent);
            switch (operator) {

                case "+":
                    // Addition
                    Result = firstNumber + secondNumber;
                    break;

                case "-":
                    // Subtraction
                    Result = firstNumber - secondNumber;
                    break;

                case "X":
                    // Multiplication
                    Result = firstNumber * secondNumber;
                    break;

                case "/":
                    // Division
                    if (secondNumber != 0) {
                        Result = firstNumber / secondNumber;

                    }
                    else {
                        Screen.textContent = "Can't divide by 0";
                        Expression.textContent = "";
                        isCalculated = false;
                        firstNumber = null;
                        secondNumber = null;
                        operator = null;
                        return;
                    }
                    break;

                case "%":
                    // Modulus
                    Result = firstNumber % secondNumber;
                    break;
            }
            Screen.textContent = Result;
            Expression.textContent = firstNumber + " " + operator + " " + secondNumber + " =";

            isCalculated = true;
        }
        else if (button.textContent === ".") {
            if (!Screen.textContent.includes(".")) {
                Screen.textContent = Screen.textContent + ".";
            }
            if (operator !== null) {
                secondNumber = Number(Screen.textContent);
            }
        }



        else {
            if (isCalculated) {
                Screen.textContent = button.textContent;
                Expression.textContent = "";
                isCalculated = false;
            }
            else if (Screen.textContent === "0.00") {
                // Replace the initial value
                Screen.textContent = button.textContent
            }
            else {
                // Append the new digit
                Screen.textContent = Screen.textContent + button.textContent
            }

            if (operator !== null) {
                secondNumber = Number(Screen.textContent);
            }
        }



    })
}
)

