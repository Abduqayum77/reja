console.log('TRAIN AREA');

// ********* Asynchronous & Promise functions *********

// ********* L-Task *********
// Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin. MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc".

function reverseSentence(string) {
    const words = string.split(' ');
    console.log(words);

    const newArray = words.map((word) => word.split('').reverse().join(''));
    // bu yerda yana bir bor split() ni ishlatdik chunki reverse() faqat array ni o'zgartira oladi, string'ni emas.
    const finalResult = newArray.join(' ');

    return finalResult;
}

console.log(reverseSentence('we like coding!'));

// function reverseWord(word) {
//     const words = word.split(' ');
//     const arr = [];

//     for (let i = 0; i < words.length; i++) {
//         const splitedWord = words[i];
//         // console.log(words[i]);
//         let reversedWord = '';

//         for (let j = splitedWord.length - 1; j >= 0; j--) {
//             reversedWord += splitedWord[j];
//         }
//         arr.push(reversedWord);
//     }
//     return arr.join(' ');
// }

// console.log(reverseWord('we like coding!'));

// ********* K-Task *********
// Shunday function yozing, u string qabul qilsin va string ichidagi unli harflar sonini qaytarsin. MASALAN: countVowels("string") return 1.

// function countVowels(string) {
//     const vowels = ['a', 'e', 'i', 'o', 'u'];
//     const arr = string.toLowerCase().split('');
//     let count = 0;
//     console.log('array:', arr);

//     for (let i = 0; i < arr.length; i++) {
//         if (vowels.includes(arr[i])) {
//             count++;
//         }
//     }

//     return count;
// }

// console.log(countVowels('CCAnI'));

// ********* F-Task *********
// Shunday findDoublers function tuzing, unga faqat bitta string argument pass bolib, agar stringda bir hil harf qatnashgan bolsa true, qatnashmasa false qaytarishi kerak. MASALAN: getReverse("hello") return true return qiladi.
// function findDoublers(string) {
//     const spilitedArr = string.split('');
//     const arr = [];

//     for (let i = 0; i < spilitedArr.length; i++) {
//         if (arr.includes(spilitedArr[i])) {
//             return true;
//         } else {
//             arr.push(spilitedArr[i]);
//             console.log(arr);
//         }
//     }
//     return false;
// }

// console.log(findDoublers('hello'));
// console.log(findDoublers('world'));

// ********* E-Task *********
// function getReverse(string) {
//     const toArray = string.split('');
//     console.log('from string to array:', toArray);

//     const reverseArray = toArray.reverse();
//     console.log('reversed array values:', reverseArray);

//     const finalResult = reverseArray.join('');
//     console.log('from array to string:', finalResult);

//     return finalResult;

//     // const reversedString = string.split('').reverse().join('');
//     // return reversedString;
// }

// // console.log(getReverse('Hello'));
// getReverse('Hello');

// ********* D-Task *********
// const moment = require('moment');
// const time = moment().format('HH:mm');

// class Shop {
//     constructor(keyboard, mouse, monitor) {
//         this.keyboard = keyboard;
//         this.mouse = mouse;
//         this.monitor = monitor;
//     }

//     qoldiq() {
//         console.log(
//             `Hozir ${time}da do'konda ${this.keyboard}ta klaviatura, ${this.mouse}ta sichqoncha va ${this.monitor}ta monitor qoldi.`,
//         );
//     }

//     sotish(amount, product) {
//         if (product === 'keyboard' && this.keyboard >= amount) {
//             this.keyboard -= amount; // this.keyboard = this.keyboard - amount;
//             console.log(`Siz ${amount}ta klaviatura sotdingiz. Qoldiq: ${this.keyboard}`);
//         } else if (product === 'mouse' && this.mouse >= amount) {
//             this.mouse -= amount;
//             console.log(`Siz ${amount}ta sichqoncha sotdingiz. Qoldiq: ${this.mouse}`);
//         } else if (product === 'monitor' && this.monitor >= amount) {
//             this.monitor -= amount;
//             console.log(`Siz ${amount}ta monitor sotdingiz. Qoldiq: ${this.monitor}`);
//         } else {
//             console.log(
//                 'Bunday mahsulot mavjud emas yoki sizning talabingizchalik miqdori yetarli emas.',
//             );
//         }
//     }

//     qabul(amount, product) {
//         if (product === 'keyboard') {
//             this.keyboard += amount; // this.keyboard = this.keyboard + amount;
//             console.log(`Siz ${amount}ta klaviatura qabul qildingiz. Qoldiq: ${this.keyboard}`);
//         } else if (product === 'mouse') {
//             this.mouse += amount;
//             console.log(`Siz ${amount}ta sichqoncha qabul qildingiz. Qoldiq: ${this.mouse}`);
//         } else if (product === 'monitor') {
//             this.monitor += amount;
//             console.log(`Siz ${amount}ta monitor qabul qildingiz. Qoldiq: ${this.monitor}`);
//         } else {
//             console.log('Bunday mahsulot mavjud emas.');
//         }
//     }
// }

// const myShop = new Shop(15, 10, 5);
// myShop.qoldiq();
// myShop.sotish(16, 'keyboard'); // 13 keyboard
// myShop.qabul(1, 'mouse'); // 11 mouse
// myShop.qabul(2, 'monitor'); // 7 monitor
// myShop.qabul(3, 'keyboard'); // 16 keyboard
// myShop.qoldiq();

// ********* C-Task *********
// function checkContent(string1, string2) {
//     let arr = string2.split('');

//     for (let i = 0; i < string1.length; i++) {
//         if (!arr.includes(string1[i])) {
//             // console.log(`The letter "${string1[i]}" is not in the string "${string2}"`);
//             return false;
//         } else {
//             arr.splice(arr.indexOf(string1[i]), 1);
//         }
//     }

//     // console.log(`All letters of "${string1}" are in the string "${string2}"`);
//     return true;
// }

// console.log(checkContent('Hello', 'olleh')); // false
// console.log(checkContent('mitgroup', 'gmtiprou')); // true
// console.log(checkContent('aab', 'abb')); // false
// console.log(checkContent('abc', 'abc')); // true
// checkContent('abc', 'cad');

// ********* B-Task *********
// function countDigit(string) {
//     let count = 0;

//     for (const ele of string) {
//         if (ele >= '0' && ele <= '9') {
//             count++;
//         }
//     }

//     console.log(`There is/are ${count} number(s) in the string ${string}`);
//     return count;
// }

// countDigit('ad2a54y79wet0sfgb9');

// ```````` Second way to count digits in a string using regex ````````
// Pattern Digit. A global search for digits in a string:
// function countDigit(string) {
//     const pattern = /\d/g;
//     let result = string.match(pattern)?.length ?? 0;

//     console.log(result);
//     return result;
// }

// countDigit('ad2a54y79wet0sfgb9');

// ********* A-Task *********
// function countLetter(letter, word) {
//     let count = 0;

//     for (let i = 0; i < word.length; i++) {
//         if (word[i] === letter) {
//             count++;
//         }
//     }

//     console.log(`The letter "${letter}" appears ${count} time(s) in the word ${word}`);
//     return count;
// }

// countLetter('d', 'nimadir');

// console.log('Jack Ma maslahatlari');
// const list = [
//     "yaxshi talaba bo'ling", //0-20
//     "to'g'ri boshliq tanglang va ko'proq xato qiling",
//     'uzingizga ishlashni boshlang',
//     "siz kuchli bo'lgan narsalarni qiling",
//     'yoshlarga investitsiya qiling',
//     "endi dam oling, foydasi yo'q endi",
// ];

// async function maslahatBering(a) {
//     if (typeof a !== 'number') throw new Error('insert a number', null);
//     else if (a <= 20) return list[0];
//     else if (a > 20 && a <= 30) return list[1];
//     else if (a > 30 && a <= 40) return list[2];
//     else if (a > 40 && a <= 50) return list[3];
//     else if (a > 50 && a <= 36) return list[4];
//     else {
//         return new Promise((resolve, reject) => {
//             setTimeout(function () {
//                 resolve(list[5]);
//             }, 5000);
//         });
//         // return list[5];
//     }
// }

// ********* call via THEN/CATCH *********

// console.log('passed hera: 0');
// maslahatBering(25)
//     .then((data) => {
//         console.log('javob:', data);
//     })
//     .catch((err) => {
//         console.log('ERROR', err);
//     });
// console.log('passed hera: 1');

// ********* ASYNC function/AWAIT *********
// async function run() {
//     let javob = await maslahatBering(25);
//     console.log(javob);
//     javob = await maslahatBering(70);
//     console.log(javob);
//     javob = await maslahatBering(41);
//     console.log(javob);
// }
// run();

// *****************************************************************

// Async va Await
//  3-mashq. User ma'lumotlari
// getUser() nomli async function yarating.
// Ichida Promise yarating:
// 2 soniyadan keyin resolve bo‘lsin.
// "User data received" qaytarsin.
// await orqali natijani qabul qiling.
// console.log() bilan chiqaring.

// async function getUser(data) {
//     return new Promise((resolve, reject) => {
//         setTimeout(function () {
//             if (typeof data === 'string') {
//                 resolve('User data received');
//             } else {
//                 reject('It is different datatype');
//             }
//         }, 1000);
//     });
// }

// async function call(data) {
//     try {
//         let response = await getUser(data);
//         console.log(response);
//     } catch (err) {
//         console.log(err);
//     } finally {
//         console.log('Finally always works');
//     }
// }

// call('5');
// ********* CALLBACK function *********

// console.log('Jack Ma maslahatlari');
// const list = [
//     "yaxshi talaba bo'ling", //0-20
//     "to'g'ri boshliq tanglang va ko'proq xato qiling",
//     'uzingizga ishlashni boshlang',
//     "siz kuchli bo'lgan narsalarni qiling",
//     'yoshlarga investitsiya qiling',
//     "endi dam oling, foydasi yo'q endi",
// ];

// function maslahatBering(a, callback) {
//     if (typeof a !== 'number') callback('insert a number', null);
//     else if (a <= 20) callback(null, list[0]);
//     else if (a > 20 && a <= 30) callback(null, list[1]);
//     else if (a > 30 && a <= 40) callback(null, list[2]);
//     else if (a > 40 && a <= 50) callback(null, list[3]);
//     else if (a > 50 && a <= 36) callback(null, list[4]);
//     else {
//         setTimeout(function () {
//             callback(null, list[5]);
//         }, 5000);
//     }
// }

// console.log('passed hera: 0');

// maslahatBering(65, (err, data) => {
//     if (err) console.log('ERROR', err);
//     else {
//         console.log('javob:', data);
//     }
// });
// console.log('passed hera: 1');
