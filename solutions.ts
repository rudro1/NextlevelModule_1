// Problem 1
function filterEvenNumbers(numbers: number[]) {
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
function reverseString(str: string) {
  let result = "";
  for (let i = str.length - 1; i >= 0; i--) {
    result = result + str[i];
  }
  return result;
}

// Problem 3
type StringOrNumber = string | number;

function checkType(val: StringOrNumber) {
  if (typeof val === "string") {
    return "String";
  } else {
    return "Number";
  }
}

// Problem 4
function getProperty<X, Y extends keyof X>(obj: X, key: Y) {
  return obj[key];
}

// Problem 5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

function toggleReadStatus(b: Book) {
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
  name: string;
  age: number;

  constructor(n: string, a: number) {
    this.name = n;
    this.age = a;
  }
}

class Student extends Person {
  grade: string;

  constructor(n: string, a: number, g: string) {
    super(n, a);
    this.grade = g;
  }

  getDetails() {
    return "Name: " + this.name + ", Age: " + this.age + ", Grade: " + this.grade;
  }
}

// Problem 7
function getIntersection(a1: number[], a2: number[]) {
  let commonOnes = [];
  for (let i = 0; i < a1.length; i++) {
    let x = a1[i];
    if (a2.includes(x)) {
      commonOnes.push(x);
    }
  }
  return commonOnes;
}
