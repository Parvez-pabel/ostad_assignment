//1) Write a function named calculateDifference that takes two arguments and returns the difference between the first and second arguments.

function calculateDifference(a, b) {
  return a - b;
}

console.log(calculateDifference(2, 3));

//2) Write a function named isOdd that takes one argument and returns true if the number is odd, and false if it is not.

function isOdd(num) {
  return num % 2 === 0;
}
console.log(isOdd(5));

//3) Write a function named findMin that takes an array of numbers and returns the smallest number in the array.

function findMin(...array) {
    return Math.min(...array)
}

console.log(findMin(10,2,60,40,5,8));

//4) Write a function named filterEvenNumbers that takes an array of numbers and returns a new array containing only the even numbers.
//এখানে চাইলে আমরা ফিল্টের ব্যবহার করতে পারি / For,while loop etc  এর মধ্যমে ও করতে পারি
function filterEvenNumbers(numbers) {
  let evenArray = [];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      evenArray.push(numbers[i]);
    }
  }
  return evenArray;
}

function filterEvenNumbers(numbers) {
  return numbers.filter((num) => num % 2 === 0);
}

console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9,10,11,12]));

//Write a function named sortArrayDescending that takes an array of numbers and returns a new array sorted in descending order.

function sortArrayDescending(numbers) {
  return numbers.sort((a, b) => b - a);
}

console.log(sortArrayDescending([2,5,3,6,7,1,9,4,8,2,4]));

/*6) Write a function named lowercaseFirstLetter that takes a capitalized string and 
returns the same string with the first letter lowercased. 
*/

function lowercaseFirstLetter(str) {
    if (str.length === 0) {
        return str
    }
    return str[0].toLowerCase() + str.slice(1);
}

console.log(lowercaseFirstLetter("Atir Ahmed Samia"));

/* 7) Write a function named findAverage that takes an array of numbers and returns the average of all elements. */

function findAverage(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum / numbers.length;
}
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 50];

console.log(findAverage(numbers));

/*8) Write a function named isLeapYear that takes a year as an argument and returns true if the year is a leap year, and false if it is not. */
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}
console.log(isLeapYear(2013));