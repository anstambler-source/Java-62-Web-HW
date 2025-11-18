// function make(){ let i=0; return ()=>++i };
// const inc=make();
// console.log(inc(), inc());

// function outer(){
//     let counter = 0;
//     return function inner(){
//         counter++;
//         console.log(counter);
//     };
// }
// const fn = outer();// fn = inner
// fn();
// fn();
// fn();
// fn();
// fn();

// function createUser(name){
//     let balance = 0;
//     return {
//         getName: () => name,
//         getBalance: (name) => balance,
//         deposit: (amount) => balance += amount
//     };
// }
//
//
// const user = createUser("Alice");
//
//
// console.log(user.getBalance());
// user.deposit(100);
// console.log(user.getBalance());
// user.deposit(200);
// console.log(user.getBalance());
//
//
// const user1 = createUser("Java 62");
// console.log(user1.getBalance());


//TODO 1 в createUser добавить поле pass, которое бы создавалось одновременно с user

// function createUser(name, pass) {
//     let balance = 0;
//     return {
//         getName: () => name,
//         getBalance: (name) => balance,
//         deposit: (amount) => balance += amount
//     };
// }

//TODO 2 - выдавать баланс только в случае указания правильного пароля

// function createUser(name, pass) {
//     let balance = 0;
//     return {
//         getName: () => name,
//         getBalance: (password) => {
//             return password === pass ? balance : 'Wrong password';},
//         deposit: (amount) => balance += amount
//     };
// }
//
// const user = createUser("Alice", 1234);
// user.deposit(102);
// console.log(user.getBalance(34678))
// console.log(user.getBalance(1234))

//TODO 3 - создать  makeMultiplier который бы мультиплицировал числа
// const double = makeMultiplier(2);
// const triple = makeMultiplier(3);
// console.log(double(10)); // 20
// console.log(triple(10)); // 30

// function makeMultiplier(multiplier) {
//     return (num) => num * multiplier
// }
//
// const double = makeMultiplier(2);
// const triple = makeMultiplier(3);
// const multFive = makeMultiplier(5)
// console.log(double(10));
// console.log(triple(10));
// console.log(multFive(100));

//TODO 4 - создать одноразовую функцию once(fn), которая бы выполнялась один раз

// function once(fn) {
//     let flag = true
//     return (() => {
//         if (flag){
//         flag = false
//         fn()}
//     })
// }
//
// const init = once(() => console.log("Инициализация выполнена"));
//
// init(); // Инициализация выполнена
// init(); // (ничего)
// init(); // (ничего)


//TODO 5 - создать функцию sayHello которая бы запоминала часть фразы

// function sayHello(word) {
//     return (name) => console.log(`${word}, ${name}!`)
// }
//
// const hi = sayHello("Привет");
// const hello = sayHello("Здравствуйте");
//
// hi("Матвей");        // Привет, Матвей!
// hello("студенты");   // Здравствуйте, студенты!

