console.log("Task1_________________________________"); 
// --1--
// 1) написати об*єкт студента який буде виводити ім*я, спеціальнісь, середній
// бал і кількість пропущених занять
// 2) написати метод який буде виводити цю інформацію
// 3) написати три варіанти студентів
// 4) прикріпити знначення за допомогою call apply bind

const stud1 = {
    name: 'Andy',
    specialty: 'economy',
    av_score: 4.5,
    miss_lessons: 25,
    info1 () {
        console.log(
            `Ім'я: ${this.name},\n` +
            `Спеціальність: ${this.specialty},\n` +
            `Середній бал: ${this.av_score},\n` +
            `Пропущених занять: ${this.miss_lessons}`
        )   
    }
};
stud1.info1();
console.log("_________________________________"); 

const stud2 = {
    name: 'Vova',
    specialty: 'law',
    av_score: 1.5,
    miss_lessons: 0.5,
    info2: show2,
};
 function show2() {
    console.log(
        `Ім'я: ${this.name},\n` +
        `Спеціальність: ${this.specialty},\n` +
        `Середній бал: ${this.av_score},\n` +
        `Пропущених занять: ${this.miss_lessons}`
    )   
}
stud2.info2();

console.log("bind_________________________________"); 
const stud3 = {
    name: 'Tolic',
    specialty: 'IT',
    av_score: -1,
    miss_lessons: 100,
//    info3: show3, // без методу всередині
};
 function show3() {
    console.log(
        `Ім'я: ${this.name},\n` +
        `Спеціальність: ${this.specialty},\n` +
        `Середній бал: ${this.av_score},\n` +
        `Пропущених занять: ${this.miss_lessons}`
    )   
};
const connect_bind = show3.bind(stud3);
connect_bind();

console.log("call_________________________________"); 
show3.call(stud3);

console.log("apply_________________________________"); 
show3.apply(stud3);




// --2--
// Написати дві кнопки і закріпити на них функції
// при натисканні на кнопку html - має видати коротке визначення що це таке
// при натисканні на кнопку css - має видати коротке визначення що це таке



// --3--
// Написати функцію магазин, яка отримує назву товару, ціну за кг і кількість товару
// функція має повертати назву товару і вартість
// перевірити на варіантах:
// 1) banana 30, 4,5
// 2) cherry 58, 1,3
// 3) jrange 89. 3,4