
// Задание 1
const people = [
   { name: 'Глеб', age: 29 },
   { name: 'Анна', age: 17 },
   { name: 'Олег', age: 7 },
   { name: 'Оксана', age: 47 }
];
console.log(people.sort((a, b) => a.age - b.age));

// Задание 2
function isPositive(num) {
   return num > 0;
}
function isMale(person) {
   return person.gender === 'male';
}
function filter(arr, ruleFunction) {
   const result = [];
   for (let i = 0; i < arr.length; i++) {
      if (ruleFunction(arr[i])) {
         result.push(arr[i]);
      }
   }
   return result;
}
console.log(filter([3, -4, 1, 9], isPositive));
const people2 = [
   {name: 'Глеб', gender: 'male'},
   {name: 'Анна', gender: 'female'},
   {name: 'Олег', gender: 'male'},
   {name: 'Оксана', gender: 'female'}
];
console.log(filter(people2, isMale));

// Задание 3
let count = 0;
const intervalId = setInterval(() => {
   console.log(new Date());
   count++;
   if (count === 10) {
      clearInterval(intervalId);
      console.log('30 секунд прошло');
   }
}, 3000);

// Задание 4
function delayForSecond(callback) {
   setTimeout(callback, 1000);
}
delayForSecond(function () {
   console.log('Привет, Глеб!');
});

// Задание 5
function delayForSecond2(cb) {
   setTimeout(() => {
      console.log('Прошла одна секунда');
      if(cb) { cb(); }
   }, 1000);
}
function sayHi(name) {
   console.log(`Привет, ${name}!`);
}
delayForSecond2(() => sayHi('Глеб'));

/*

// Задание 1
console.log('js'.toUpperCase());

// Задание 2
function filterByPrefix(arr, prefix) {
  const p = prefix.toLowerCase();
  return arr.filter(s => s.toLowerCase().startsWith(p));
}
console.log(filterByPrefix(['JS-разработчик', 'java-разработчик', 'python', 'JS-вёрстка'], 'js'));

// Задание 3
console.log(Math.floor(32.58884));
console.log(Math.ceil(32.58884));
console.log(Math.round(32.58884));

// Задание 4
const nums = [52, 53, 49, 77, 21, 32];
console.log('min:', Math.min(...nums), 'max:', Math.max(...nums));

// Задание 5
function random1to10() {
  return Math.floor(Math.random() * 10) + 1;
}
console.log(random1to10());

// Задание 6
function randomArray(n) {
  const len = Math.floor(n / 2);
  return Array.from({ length: len }, () => Math.floor(Math.random() * (n + 1)));
}
console.log(randomArray(10));

// Задание 7
function randomInRange(a, b) {
  return Math.floor(Math.random() * (b - a + 1)) + a;
}
console.log(randomInRange(5, 15));

// Задание 8
console.log(new Date().toLocaleString('ru-RU'));

// Задание 9
const currentDate = new Date();
const futureDate = new Date(currentDate);
futureDate.setDate(currentDate.getDate() + 73);
console.log(futureDate.toLocaleDateString('ru-RU'));

// Задание 10
function formatDate(date) {
  const months = ['января','февраля','марта','апреля','мая','июня',
                  'июля','августа','сентября','октября','ноября','декабря'];
  const days = ['воскресенье','понедельник','вторник','среда','четверг',
                'пятница','суббота'];
  const d = new Date(date);
  const pad = n => String(n).padStart(2, '0');
  return `Дата: ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()} — это ${days[d.getDay()]}.\n` +
         `Время: ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
console.log(formatDate(new Date()));

const number = [1, 5, 4, 10, 0, 3];
let i = 0;

while (i < number.length && number[i] !== 10) {
    console.log(number[i]);
    i++;
}

if (i < number.length) {
    console.log(10);
}

// Задание 2
const numbers = [1, 5, 4, 10, 0, 3];
let index = -1;
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 4) {
        index = i;
        break;
    }
}
console.log(index);

// Задание 3
const values = [1, 3, 5, 10, 20];
console.log(values.join(' '));

// Задание 4
const grid = [[], [], []];
for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
        grid[i].push(1);
    }
}
console.log(grid);

// Задание 5
const initial = [1, 1, 1];
initial.push(2, 2, 2);
console.log(initial);

// Задание 6
const mixedArray = [9, 8, 7, 'a', 6, 5];
mixedArray.sort();
const numbersOnly = mixedArray.filter(item => typeof item === 'number');
console.log(numbersOnly);

// Задание 7
const quizNumbers = [9, 8, 7, 6, 5];
const userGuess = prompt('Введите число:');
if (quizNumbers.includes(userGuess)) {
    alert('Угадал!');
} else {
    alert('Не угадал!');
}

// Задание 8
const text = 'abcdef';
const reversedText = text.split('').reverse().join('');
console.log(reversedText);

// Задание 9
const nestedArray = [[1, 2, 3], [4, 5, 6]];
const flatArray = [...nestedArray.flat()];
console.log(flatArray);

// Задание 10
const sequence = [5, 2, 8, 1, 9, 3];
for (let i = 0; i < sequence.length - 1; i++) {
    console.log(sequence[i] + sequence[i + 1]);
}

// Задание 11
function squareArray(arr) {
    return arr.map(num => num * num);
}
console.log(squareArray([1, 2, 3, 4]));

// Задание 12
function wordLength(arr) {
    return arr.map(word => word.length);
}
console.log(wordLength(['hello', 'world']));

// Задание 13
function negativeArray(arr) {
    return arr.filter(num => num < 0);
}
console.log(negativeArray([1, -2, 3, -4, 5]));

// Задание 14
const originalArray = [];
for (let i = 0; i < 10; i++) {
    originalArray.push(Math.floor(Math.random() * 11));
}
const evenNumbers = originalArray.filter(num => num % 2 === 0);
console.log('Исходный массив:', originalArray);
console.log('Массив четных чисел:', evenNumbers);

// Задание 15
const randomArray = [];
for (let i = 0; i < 6; i++) {
    randomArray.push(Math.floor(Math.random() * 10) + 1);
}
console.log('Массив:', randomArray);
console.log('Среднее арифметическое:', randomArray.reduce((acc, curr) => acc + curr, 0) / randomArray.length);

/*

// Задание 1
function minNumber(a, b) {
    return a < b ? a : b;
}

// Задание 2
function checkParity(n) {
    return n % 2 === 0 ? 'Число четное' : 'Число нечетное';
}

// Задание 3
function squareConsole(num) {
    console.log(num * num);
}

function squareValue(num) {
    return num * num;
}

// Задание 4
function checkAge() {
    let age = prompt('Сколько вам лет?');
    if (age < 0) {
        return 'Вы ввели неправильное значение';
    } else if (age >= 13) {
        return 'Добро пожаловать!';
    } else {
        return 'Привет, друг!';
    }
}

// Задание 5
function multiplyNumbers(a, b) {
    if (isNaN(a) || isNaN(b)) {
        return 'Одно или оба значения не являются числом';
    }
    return a * b;
}

// Задание 6
function cubeNumber() {
    let num = prompt('Введите число:');
    if (isNaN(num)) {
        return 'Переданный параметр не является числом';
    }
    return `${num} в кубе равняется ${Math.pow(num, 3)}`;
}

// Задание 7
function Circle(radius) {
    this.radius = radius;
    
    this.getArea = function() {
        return Math.PI * this.radius * this.radius;
    }
    
    this.getPerimeter = function() {
        return 2 * Math.PI * this.radius;
    }
}

let circle1 = new Circle(5);
let circle2 = new Circle(10);

console.log(minNumber(8, 4), minNumber(6, 6));
console.log(checkParity(4), checkParity(7)); 
squareConsole(4); // 16
console.log(squareValue(4)); 
console.log(checkAge()); 
console.log(multiplyNumbers(4, 5), multiplyNumbers('4', 5)); 
console.log(cubeNumber());
console.log(circle1.getArea(), circle2.getPerimeter());

// Задание 1
for (let i = 0; i < 2; i++) {
    console.log('Привет');
}

// Задание 2
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// Задание 3
for (let i = 7; i <= 22; i++) {
    console.log(i);
}

// Задание 4
const obj = {
    'Коля': '200',
    'Вася': '300',
    'Петя': '400'
};

for (const key in obj) {
    console.log(`${key} — зарплата ${obj[key]} долларов.`);
}

// Задание 5
let n = 1000;
let num = 0;

while (n >= 50) {
    n /= 2;
    num++;
}

console.log(n);
console.log(num);

// Задание 6
const firstFriday = 5;

for (let day = firstFriday; day <= 31; day += 7) {
    console.log(`Сегодня пятница, ${day}-е число. Необходимо подготовить отчет.`);
}

// Задание 1
let password = 'пароль';
let input = prompt('Введите пароль');
if (input === password) alert('Пароль введен верно');
else alert('Пароль введен неправильно');

// Задание 2
let c = 2;
if (c > 0 && c < 10) console.log('Верно');
else console.log('Неверно');

// Задание 3
let d = 50, e = 150;
if (d > 100 || e > 100) console.log('Верно');
else console.log('Неверно');

// Задание 4
let a = '2';
let b = '3';
alert(Number(a) + Number(b));

// Задание 5
let monthNumber = 12;
switch (monthNumber) {
  case 12: case 1: case 2: console.log('зима'); break;
  case 3: case 4: case 5: console.log('весна'); break;
  case 6: case 7: case 8: console.log('лето'); break;
  case 9: case 10: case 11: console.log('осень'); break;
  default: console.log('неверный номер месяца');
}

// Задание 1
{
  let a = 10;
  alert(a);
  a = 20;
  alert(a);
}

// Задание 2
{
  let year = 2007;
  alert(year);
}

// Задание 3
{
  let creator = 'Брендан Айх';
  alert(creator);
}

// Задание 4
{
  let x = 10;
  let y = 2;
  alert(x + y);
  alert(x - y);
  alert(x * y);
  alert(x / y);
}

// Задание 5
{
  let result = 2 ** 5;
  alert(result);
}

// Задание 6
{
  let a = 9;
  let b = 2;
  alert(a % b);
}

// Задание 7
{
  let num = 1;
  num += 5;
  num -= 3;
  num *= 7;
  num /= 3;
  num++;
  num--;
  alert(num);
}

// Задание 8
{
  let age = prompt('Сколько вам лет?');
  alert(age);
}

// Задание 9
{
  let user = {
    name: 'Анна',
    age: 28,
    isAdmin: true
  };
}

// Задание 10
{
  let name = prompt('Как вас зовут?');
  alert(`Привет, ${name}!`);
}
*/