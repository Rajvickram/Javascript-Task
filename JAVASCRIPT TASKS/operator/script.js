
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        alert("Cannot divide by zero");
        return null;
    }
    return a / b;
}


function appendToDisplay(value) {
    const repeat = document.getElementById('display');
    if (repeat.value === '0') {
        repeat.value = value;  
    } else {
        repeat.value += value;  
    }
}


function clearDisplay() {
    document.getElementById('display').value = '0';
}


function clearLastElement() {
    const seen = document.getElementById('display');
    display.value = seen.value.slice(0, -1);  
}
function calculateResult() {
    const display = document.getElementById('display');
    const [a, operator, b] = display.value.match(/(\d+)([+\-*/])(\d+)/).slice(1);
    const num1 = parseFloat(a);
    const num2 = parseFloat(b);

    let result;
    switch (operator) {
        case '+': 
        result = add(num1, num2); 
        break;
        case '-': 
        result = subtract(num1, num2);
        break;
        case '*':
        result = multiply(num1, num2);
        break;
        case '/': result = divide(num1, num2); 
        break;
    }

    display.value = result !== null ? result : '0';
}