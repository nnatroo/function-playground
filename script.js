const output = document.getElementById("output");

function log(message) {
    output.textContent += message + "\n";
}

output.addEventListener("click", function () {
    console.log("Clicked!");
})

/* 1. FUNCTION TYPES */

// Function Declaration
function testDeclaration() {
    log("Function Declaration executed");
}

// Function Expression
const testExpression = function () {
    log("Function Expression executed");
};

// Arrow Function
const testArrow = () => {
    log("Arrow Function executed");
};

/* 2. THIS BEHAVIOR */

const obj = {
    value: 42,

    normal: function () {
        log("Normal function this.value = " + this.value);
    },

    arrow: () => {
        log("Arrow function this = " + this);
    }
};

function normalThis() {
    obj.normal();
}

function arrowThis() {
    obj.arrow();
}

/* 3. PARAMETERS */

function defaultParams(a = 10, b = 5) {
    log("Default params result: " + (a + b));
}

function restParams(...numbers) {
    let sum = 0;
    for (let n of numbers) sum += n;
    log("Rest params sum: " + sum);
}

/* 4. CALLBACKS */

function processNumber(num, callback) {
    callback(num);
}

function runCallback() {
    processNumber(5, function (n) {
        log("Callback received number: " + n);
    });
}

/* 5. IIFE */

function runIIFE() {
    (function () {
        log("IIFE executed immediately");
    })();
}
