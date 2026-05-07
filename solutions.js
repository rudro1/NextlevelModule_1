"use strict";
// Problem 1
function filterEvenNumbers(numbers) {
    let evens = [];
    for (let i = 0; i < numbers.length; i++) {
        let n = numbers[i];
        if (n % 2 === 0) {
            evens.push(n);
        }
    }
    return evens;
}
// Problem 2
function reverseString(str) {
    let result = "";
    for (let i = str.length - 1; i >= 0; i--) {
        result = result + str[i];
    }
    return result;
}
function checkType(val) {
    if (typeof val === "string") {
        return "String";
    }
    else {
        return "Number";
    }
}
// Problem 4
function getProperty(obj, key) {
    return obj[key];
}
function toggleReadStatus(b) {
    let updatedBook = {
        title: b.title,
        author: b.author,
        publishedYear: b.publishedYear,
        isRead: true
    };
    return updatedBook;
}
// Problem 6
class Person {
    name;
    age;
    constructor(n, a) {
        this.name = n;
        this.age = a;
    }
}
class Student extends Person {
    grade;
    constructor(n, a, g) {
        super(n, a);
        this.grade = g;
    }
    getDetails() {
        return "Name: " + this.name + ", Age: " + this.age + ", Grade: " + this.grade;
    }
}
// Problem 7
function getIntersection(a1, a2) {
    let commonOnes = [];
    for (let i = 0; i < a1.length; i++) {
        let x = a1[i];
        if (a2.includes(x)) {
            commonOnes.push(x);
        }
    }
    return commonOnes;
}
