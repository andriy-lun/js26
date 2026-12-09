// console.log("Task1_________________________________");  
// ---1---
// Перепишіть функцію, використовуючи '?' або '||'
// function checkAge(age) {
// if (age > 18) {
// return true;
// } else {
// return confirm('Батьки дозволили?');
// }
// }

    function checkAge(age) {
        return (age > 18) ? true :  confirm('Батьки дозволили?');
    }
    function checkAge2 (age2) {
        return (age2 >18) || confirm('Батьки дозволили?');
    }
    alert( checkAge(17) );
    alert( checkAge2(20) );

// console.log("\nTask2_________________________________");

// ---2---
// Напишіть функцію min(a, b), яка повертає менше з двох чисел a та b.

// function min(a,b) {
//     return (a === b)? "Числа рівні" : (a < b) ? a : b;
// }
// let res = min(10,10);
// console.log(res);

// function minimum (a1, b1) {
//     return Math.min(a1,b1);
// }
// console.log(minimum(100,200));

// function mini(...numbers) {
//     return Math.min(...numbers);
// }
// console.log(mini(1,3,6,0,100));

// console.log("\nTask3_________________________________");
// ---3---
// Перепишіть з використанням стрілкових функцій
// Замініть Функціональні Вирази на стрілкові функції у коді нижче:
// function ask(question, yes, no) {
// if (confirm(question)) yes();
// else no();
// }
// ask(
// "Ви згодні?"
// ,
// function() { alert("Ви погодились."); },
// function() { alert("Ви скасували виконання."); }
// );

const ask = (question, yes, no) => {
    if (confirm(question)) yes(); //confirm(question) ? yes() : no();
        else no();
};
ask("Ви згодні?",
() => {alert("Ви погодились.")}, // якщо 1 дія то {} можна опускати
() => {alert("Ви скасували виконання.")} // якщо 1 дія то {} можна опускати
);