"use strict";
// 0 1 1 2 3 5 8 13 21 34
//     a b
let a = 0;
let b = 1;
let c = 0;
function fibonacci(n) {
    if (n >= 0) {
        for (let i = 0; i <= n; i++) {
            a = b;
            b = c;
            c = a + b;
            console.log(c);
        }
    }
    else {
        throw new Error("Number is negative");
    }
}
fibonacci(-10);
