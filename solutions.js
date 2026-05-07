"use strict";
// Problem 1
function filterEvenNumbers(numbers) {
    const result = [];
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] % 2 === 0) {
            result.push(numbers[i]);
        }
    }
    return result;
}
// Problem 2
function reverseString(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}
function checkType(input) {
    if (typeof input === "string") {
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
function toggleReadStatus(book) {
    const newBook = {
        title: book.title,
        author: book.author,
        publishedYear: book.publishedYear,
        isRead: true
    };
    return newBook;
}
// Problem 6
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
class Student extends Person {
    grade;
    constructor(name, age, grade) {
        super(name, age);
        this.grade = grade;
    }
    getDetails() {
        return "Name: " + this.name + ", Age: " + this.age + ", Grade: " + this.grade;
    }
}
// Problem 7
function getIntersection(arr1, arr2) {
    const common = [];
    for (let i = 0; i < arr1.length; i++) {
        const currentNumber = arr1[i];
        if (arr2.includes(currentNumber)) {
            common.push(currentNumber);
        }
    }
    return common;
}
