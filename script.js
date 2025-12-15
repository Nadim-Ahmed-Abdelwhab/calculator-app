let result = document.getElementById('result');
let ac = document.getElementById('ac');
let del = document.getElementById('del');
let dott = document.getElementById('dott');
let division = document.getElementById('division');
let minus = document.getElementById('minus');
let plus = document.getElementById('plus');
let multi = document.getElementById('multi');
let equal = document.getElementById('equal');
let num1 = document.getElementById('number1');
let num2 = document.getElementById('number2');
let num3 = document.getElementById('number3');
let num4 = document.getElementById('number4');
let num5 = document.getElementById('number5');
let num6 = document.getElementById('number6');
let num7 = document.getElementById('number7');
let num8 = document.getElementById('number8');
let num9 = document.getElementById('number9');
let num0 = document.getElementById('number0');
let num00 = document.getElementById('number00');

// append value 
let shouldResetScreen = false;

function isOperator(char) {
    return ['+', '-', '*', '/', '.'].includes(char);
}

function appendValue(value) {
    if (shouldResetScreen && !isOperator(value)) {
        result.value = "";
        shouldResetScreen = false;
    }

    if (isOperator(value)) {
        shouldResetScreen = false;
    }


    let currentValue = result.value;
    let lastChar = currentValue.slice(-1);

    if (isOperator(value) && isOperator(lastChar)) {
        result.value = currentValue.slice(0, -1) + value;
        return;
    }

    if (isOperator(value) && currentValue === "") {
        if (value === '.') {
            result.value = "0.";
            return;
        } else if (value !== '-') {
            return;
        }
    }

    result.value += value;
}

num0.addEventListener('click', () => {
    appendValue('0')
});
num00.addEventListener('click', () => {
    appendValue('00')
});
num1.addEventListener('click', () => {
    appendValue('1')
});
num2.addEventListener('click', () => {
    appendValue('2')
});
num3.addEventListener('click', () => {
    appendValue('3')
});
num4.addEventListener('click', () => {
    appendValue('4')
});
num5.addEventListener('click', () => {
    appendValue('5')
});
num6.addEventListener('click', () => {
    appendValue('6')
});
num7.addEventListener('click', () => {
    appendValue('7')
});
num8.addEventListener('click', () => {
    appendValue('8')
});
num9.addEventListener('click', () => {
    appendValue('9')
});
plus.addEventListener('click', () => appendValue('+'));
minus.addEventListener('click', () => appendValue('-'));
multi.addEventListener('click', () => appendValue('*'));
division.addEventListener('click', () => appendValue('/'));
dott.addEventListener('click', () => appendValue('.'));



result.addEventListener('keydown', function (event) {
    let key = event.key;
    if (/[a-zA-Z\s]/.test(key)) {
        event.preventDefault();
    }
});
// ac button
function clearResult() {
    result.value = '';
    shouldResetScreen = false;
};

ac.addEventListener('click', () => {
    clearResult();
});

// delete one number
function deleted() {
    result.value = result.value.slice(0, -1);
    shouldResetScreen = false;
};

del.addEventListener('click', () => {
    deleted();
});

// plus
function calculate() {
    try {
        result.value = eval(result.value);
        shouldResetScreen = true;
    } catch (error) {
        result.value = "Error";
    }
};

equal.addEventListener('click', () => {
    calculate()
})



result.addEventListener('keydown', function(event) {
    
    if (event.key === 'Enter') {
        event.preventDefault();
        calculate();
        
    } else if (event.key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    }
    
});

function deleteLast() {
    result.value = result.value.slice(0, -1);
    shouldResetScreen = false;
}