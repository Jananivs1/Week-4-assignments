"use strict";
let result = 1;
function factorial(n) {
    if (n >= 1) {
        for (let i = 2; i <= n; i++) {
            result = result * i;
        }
    }
    else {
        throw new Error("Number is negative");
    }
    console.log("The factorial of number " + n + " is " + result);
}
factorial(-2);
