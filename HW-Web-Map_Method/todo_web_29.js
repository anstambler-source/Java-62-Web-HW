//TODO checkPassword сделает код более чистым и переиспользуемым - реализуйте все проверки пароля через него
//Добавить внесение тоже с проверкой пароля

// function createUser(login, pass, startBalance = 0) {
//     let balance = startBalance;
//     return {
//         getLogin: () => login,
//         checkPassword: (p) => {
//             return pass === p;
//         },
//         getBalance: (p) => {
//             if (p===pass) {
//                 console.log(`Your balance: ${balance}`);
//                 return balance;
//             } else {
//                 console.log(`Wrong password!`);
//                 return null;
//             }
//         },
//         deposit: (p, amount) => {
//             if (p===pass) {balance += amount}
//             else console.log('Wrong password. Deposit rejected.')}
//     };
// }
// const user = createUser("user", "1234", 1000);
// user.deposit('1111', 100)
// user.getBalance('1234')
// user.deposit('1234', 100)
// user.getBalance('1234')

//TODO 2 Дан массив чисел. Получить новый массив, где каждое число возведено в квадрат.

// const nums = [1, 2, 3, 4];
//
// const newNums = nums.map(num=> Math.pow(num, 2))
// console.log(newNums)


//TODO 3 Дан массив строк const users = ["Anna", "Ivan", "Olga"];. Построить новый массив строк вида:["1/3: Anna", "2/3: Ivan", "3/3: Olga"] (добавляется номер по порядку и длина)

// const users = ["Anna", "Ivan", "Olga"];
// const newUsers = users.map((user, i) => `${i + 1}/${users.length}: ${user}`);
// console.log(newUsers);

//TODO 4 Есть массив пользователей с годом рождения.
// Нужно для каждого посчитать возраст и добавить флаг isAdult.

// const rawUsers = [
//     { name: "Anna", birthYear: 2000 },
//     { name: "Ivan", birthYear: 2010 }
// ];
// const currentYear = 2025;
//
// const checkRawUsers = rawUsers.map(user => (
//     {...user, isAdult: currentYear - user.birthYear >= 18 ? true : false}))
//
// console.log(checkRawUsers);

// Ожидаемый результат
// [
//   { name: "Anna", birthYear: 2000, age: 25, isAdult: true },
//   { name: "Ivan", birthYear: 2010, age: 15, isAdult: false }
// ]

//TODO 5 Есть заказы с техническими статусами. Нужно добавить человеко-понятный текст статуса.

// const orders = [
//     { id: 1, status: "pending" },
//     { id: 2, status: "processing" },
//     { id: 3, status: "done" },
//     { id: 4, status: "rejected" }
// ];
//
// const statusMap = {
//     pending: "Ожидает подтверждения",
//     processing: "В обработке",
//     done: "Выполнено",
//     rejected: "Отклонено"
// };
//
// const ordersStatus = orders.map(order => (
//     {...order, statusText: statusMap[order.status]}
// ));
// console.log(ordersStatus);

// ожидаемый результат
// [
//   { id: 1, status: "pending", statusText: "Ожидает подтверждения" },
//   ...
// ]

//TODO 6 (со звездочкой)
// Есть исходный массив

// const orders = [
//     {
//         id: 1,
//         customerName: "Anna",
//         status: "paid",         // new | paid | shipped | cancelled
//         total: 1200,           // сумма в рублях
//         createdAt: "2025-11-01T10:15:00Z"
//     },
//     {
//         id: 2,
//         customerName: "Ivan",
//         status: "new",
//         total: 300,
//         createdAt: "2025-11-18T09:00:00Z"
//     },
//     {
//         id: 3,
//         customerName: "Olga",
//         status: "shipped",
//         total: 7000,
//         createdAt: "2025-10-20T14:30:00Z"
//     },
//     {
//         id: 4,
//         customerName: "Petr",
//         status: "cancelled",
//         total: 1500,
//         createdAt: "2025-11-10T12:00:00Z"
//     }
// ];
//

//Задача
//
// Оставить только те заказы, которые: оплачены или отправлены (status === "paid" или "shipped"),
//и при этом сумма заказа не меньше 1000.
//Преобразовать каждый такой заказ в объект “для интерфейса”:
//title: строка вида "Заказ #1 от 01.11.2025";
// subtitle: "Клиент: Anna";
// statusText: человеко-понятный статус;
// totalFormatted: "1 200 NIS";
//isBigOrder: true / false — крупный заказ (сумма ≥ 5000).

// const newOrders = orders.filter(
//     (order) => (order.status === "paid" || order.status === "shipped") && order.total >= 1000).map(
//         (order, i) => (
//     {title: `Заказ #${i + 1} от ${order.createdAt.slice(0 , 10).split('-').reverse().join('.')}`,
//     subtitle: `Клиент: ${order.customerName}`,
//     statusText: order.status === 'paid' ? 'оплачен' : 'отправлен',
//         totalFormatted: `${order.total} RUB`,
//         isBigOrder: order.total >= 5000 ? true : false}
// ));
// console.log(newOrders);