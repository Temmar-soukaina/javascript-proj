function reverseString(str) {
    return str.split("").reverse().join("");
}

function countCharacters(str) {
    return str.length;
}

function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

console.log(reverseString("Hello")); 

console.log(countCharacters("JavaScript")); 


console.log(capitalizeWords("hello world javascript")); 

function findMax(arr) {
    return Math.max(...arr);
}

function findMin(arr) {
    return Math.min(...arr);
}

function sumArray(arr) {
    return arr.reduce((sum, number) => sum + number, 0);
}

function filterArray(arr, condition) {
    return arr.filter(condition);
}

const numbers = [10, 5, 20, 8, 15];

console.log(findMax(numbers));

console.log(findMin(numbers));


console.log(sumArray(numbers));


console.log(filterArray(numbers, number => number > 10));

function factorial(n) {
    if (n < 0 || !Number.isInteger(n)) {
        return "Invalid number";
    }

    let result = 1;

    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    return result;
}

function isPrime(n) {
    if (n <= 1 || !Number.isInteger(n)) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

function fibonacci(n) {
    if (!Number.isInteger(n) || n < 0) {
        return [];
    }

    let sequence = [];

    let a = 0;
    let b = 1;

    for (let i = 0; i < n; i++) {
        sequence.push(a);

        let next = a + b;
        a = b;
        b = next;
    }

    return sequence;
}
console.log(factorial(5));

console.log(isPrime(7));

console.log(isPrime(10));

console.log(fibonacci(10));
