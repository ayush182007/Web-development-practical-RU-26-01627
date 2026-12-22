
// Addition function
function addition() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML =
        "Result: " + (a + b);
}

// Subtraction function
function subtraction() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML =
        "Result: " + (a - b);
}

// Multiplication function
function multiplication() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML =
        "Result: " + (a * b);
}

// Division function
function division() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    if (b === 0) {
        document.getElementById("result").innerHTML =
            "Cannot divide by zero!";
    } else {
        document.getElementById("result").innerHTML =
            "Result: " + (a / b);
    }
}

// Add event listeners
document.getElementById("add").addEventListener("click", addition);

document.getElementById("sub").addEventListener("click", subtraction);

document.getElementById("mul").addEventListener("click", multiplication);

document.getElementById("div").addEventListener("click", division);

