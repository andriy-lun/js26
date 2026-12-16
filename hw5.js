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


console.log("\nTask3_________________________________"); 

// --3--
// Написати функцію магазин, яка отримує назву товару, ціну за кг і кількість товару
// функція має повертати назву товару і вартість
// перевірити на варіантах:
// 1) banana 30, 4,5
// 2) cherry 58, 1,3
// 3) orange 89. 3,4

const obj1 = {
    name: 'banana',
    price: 30,
    quantity: 4.5,
    prnt: storeinfo,
}
const obj2 = {
    name: 'cherry',
    price: 58,
    quantity: 1.3,
    prnt: storeinfo,
}
const obj3 = {
    name: 'orange',
    price: 89,
    quantity: 3.4,
    prnt: storeinfo,
}

function storeinfo(){
    const total = (this.quantity*this.price).toFixed(2);
    return `${this.name}: ${total}`;
}
console.log(obj1.prnt());
console.log(obj2.prnt());
console.log(obj3.prnt());

console.log("\nCALL_________________________________"); 
console.log(storeinfo.call(obj1)); // banana: 135.00
console.log(storeinfo.call(obj2)); // cherry: 75.40
console.log(storeinfo.call(obj3)); // orange: 302.60

console.log("\nAPPLY_________________________________"); 
console.log(storeinfo.apply(obj1)); // banana: 135.00
console.log(storeinfo.apply(obj2)); // cherry: 75.40
console.log(storeinfo.apply(obj3)); // orange: 302.60

console.log("\nBIND_________________________________"); 
const bananaInfo = storeinfo.bind(obj1);
const cherryInfo = storeinfo.bind(obj2);
const orangeInfo = storeinfo.bind(obj2);

console.log(bananaInfo()); // banana: 135.00
console.log(cherryInfo()); // cherry: 75.40
console.log(orangeInfo()); // cherry: 302.60