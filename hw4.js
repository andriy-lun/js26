console.log("Task1_________________________________");  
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

console.log("\nTask2_________________________________");
// ---2---
// Напишіть функцію min(a, b), яка повертає менше з двох чисел a та b.
console.log("\nTask3_________________________________");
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