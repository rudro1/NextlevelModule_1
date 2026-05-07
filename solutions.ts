// Problem 1
function filterEvenNumbers(numbers: number[]): number[] {
  const result: number[] = [];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      result.push(numbers[i]);
    }
  }
  return result;
}

// Problem 2
function reverseString(str: string): string {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

// Problem 3
type StringOrNumber = string | number;

function checkType(input: StringOrNumber): string {
  if (typeof input === "string") {
    return "String";
  } else {
    return "Number";
  }
}

// Problem 4
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// Problem 5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

function toggleReadStatus(book: Book) {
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
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return "Name: " + this.name + ", Age: " + this.age + ", Grade: " + this.grade;
  }
}

// Problem 7
function getIntersection(arr1: number[], arr2: number[]): number[] {
  const common: number[] = [];
  for (let i = 0; i < arr1.length; i++) {
    const currentNumber = arr1[i];
    if (arr2.includes(currentNumber)) {
      common.push(currentNumber);
    }
  }
  return common;
}
