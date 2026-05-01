'use strict';

function findExpression(num) {
    if(num === 1) return '1';
    if(num < 1) return null;
    if(Number.isNaN(num)) return undefined;

    let add = findExpression(num - 5);
    if(add !== null) {
        return `(${add} + 5)`;
    }

    if(num % 3 === 0) {
        let mul = findExpression(num / 3);
        if(mul !== null) {
            return `(${mul} * 3)`;
        }
    }

    return null;
}

console.log(findExpression(32));