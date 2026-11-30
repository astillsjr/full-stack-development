function isLeapYear(num) {
  if (num % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
    return `${num} is a leap year.`
  }

  return `${num} is not a leap year.`
}

const year = 2004;
const result = isLeapYear(year);

console.log(result);