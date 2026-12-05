console.log("Task1_________________________________")
// -- 1 --
// У вас є масив об’єктів fruts, і в кожному з них є name
// Напишіть код, який перетворює їх в масив імен.
const fruts = [
{ id: 0, name: "Apple" },
{ id: 1, name: "Tomat" },
{ id: 2, name: "Cherry" },
{ id: 3, name: "Orange" },
];
//console.log(fruts[0].name);
let arrName = [];
for (let i = 0; i < fruts.length; i++) {
    arrName.push(fruts[i].name);
};
console.log(arrName);

const arrNameMap = fruts.map(item => item.name);
console.log(arrNameMap);

console.log("\nTask2_________________________________");
// -- 2 --
//Виведіть парні числа від 2 до 10, використовуючи цикл for.
let arrEven = [];
for (let even = 1; even <= 10; even++) {
    if (even%2 === 0) {
        arrEven.push(even);
        console.log(even);
    }   
}
console.log(arrEven);

for (let even2 = 2; even2 <= 10; even2 += 2) {
    console.log(even2);
} 

console.log("\nTask3_________________________________");
// -- 3 --
//Замініть цикл "for" на "while"
// for (let i = 0; i < 5; i++) {
// console.lpg( `цифра ${i}!` );
// }
let i = 0;
let arrWhile = [];
while (i < 5) {
    //i++; //на початку циклу виведе 1,2,3,4,5
    console.log( `цифра ${i}!` );
    arrWhile.push(i);
    i++; //в кінці циклу виведе 0,1,2,3,4 - згідно умови for...
}
console.log(arrWhile);

console.log("\nTask4_________________________________");
// -- 4 --
//Напишіть цикл, який пропонує prompt ввести число більше за 100.
//Якщо відвідувач введе менше число – попросити ввести ще раз, і так далі.
//Цикл повинен запитувати число доти, доки відвідувач не введе число,
// більше за 100, або не скасує ввід/введе порожній рядок.

let message = "Введіть, будь ласка, число більше за 100:";
while (true) {
    let sto = prompt(message);
    if (sto === null || sto === "") {
        alert(`Дякую, спробуйте іншим разом.`);
        break;
    } else if (isNaN(sto) || sto.trim() === "") {
        message = "Це не число. Повторіть, будь ласка, ввід числа більшого за 100:";
    } else if (Number(sto) <= 100) {
        message = "Число повинне бути строго більше 100. Повторіть, будь ласка, ввід:";
    } else {
        alert(`Дякую, ви ввели коректне число ${sto}.`);
        break;
    }
}

console.log("\nTask5_________________________________");
// -- 5 --
// Вирахуйте середній вік
// const girls = [
// { age: 23, name: "Оля" },
// { age: 29, name: "Аня" },
// { age: 10, name: "Юля" },
// { age: 20, name: "Катя" },
// ];