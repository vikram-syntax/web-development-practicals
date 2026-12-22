function calculate(operation) {
    const val1 = document.getElementById("num1").value;
    const val2 = document.getElementById("num2").value;
    const resultEl = document.getElementById("result");

    if (val1 === "" || val2 === "") {
        resultEl.textContent = "Please enter both numbers.";
        return;
    }

    const num1 = parseFloat(val1);
    const num2 = parseFloat(val2);
    let output;

    switch (operation) {
        case "add":
            output = num1 + num2;
            break;
        case "subtract":
            output = num1 - num2;
            break;
        case "multiply":
            output = num1 * num2;
            break;
        case "divide":
            if (num2 === 0) {
                resultEl.textContent = "Cannot divide by zero";
                return;
            }
            output = num1 / num2;
            break;
        default:
            output = "Invalid operation";
    }

    resultEl.textContent = Number.isInteger(output) ? output : output.toFixed(2);
}
