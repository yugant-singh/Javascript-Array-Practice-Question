
// ✅Q1  const colors = ["red", "green", "blue"];
// // Pehle 2 colors ko destructure karke variables me store karo.
// let [a,b] = colors;
// console.log(a);
// console.log(b);
//--------------------------------------------------
//  ✅ 2️⃣ Easy-Med:

// const nums = [10, 20, 30, 40];
// // Pehle aur last element destructure karke variables me lo.

// let [a,,,b] = nums
// console.log(a,b);

//--------------------------------------------------

//  ✅3️⃣ Medium:

// const user = ["Yugant", 21, "Developer", "Delhi"];
// // name aur city ko destructure karo (rest ko ignore karo).
// let name  = user[0]
// let city = user[user.length-1]

// console.log(name ,city);
//--------------------------------------------------

// ✅ 4️⃣ Medium-Hard:

// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// // Sirf 3rd aur 8th index ke element destructure karo.

// let a = arr[8];
// let b= arr[3];
// console.log(a,b);

//--------------------------------------------------

// ✅ 5️⃣ Hard:

//  const nested = [1, [2, 3], [4, [5, 6]]];
// // // Nested destructuring se 6 tak pahuchkar variable me lo.

// let [a,[b,c],[d,[e,f]]] = nested;
// console.log(f);
//----------------------------------------------------
//==================================================

//✅ 2️⃣ forEach()
//------------------------------------------------
//✅ 1️⃣ Easy:

const arr = [1, 2, 3];
// Har element ko console me print karo using forEach()

// arr.forEach(function(value){
//     console.log(value);
// })
//--------------------------------------------------

//✅2️⃣ Medium:

// const names = ["Yugant", "Tanu", "Ravi"];
// // Har name ke sath "Hello" print karo (Hello Yugant ...)
// names.forEach(function(elem){
//     console.log(`Hello ${elem} `);
// })
//----------------------------------------------------

//✅ 3️⃣ Medium:

// const numbers = [2, 4, 6, 8];
// // Har number ka square print karo.

// numbers.forEach(function(value){
//     console.log(value*value);
// })
//--------------------------------------------------

// ✅  4️⃣ Hard:

// const nums = [1, 2, 3, 4];
// // Total sum nikalne ka logic likho without reduce(), only using forEach()
// let sum = 0;
// nums.forEach(function(num){
//     sum = sum+num;

// })
// console.log(sum);
//---------------------------------------------------

//✅ 5️⃣ Challenging:

// const users = [
//   { name: "A", age: 28 },
//   { name: "B", age: 22 },
//   { name: "C", age: 25 }
// ];
// // forEach() use karke sabka average age nikalna hai.


// let avgAge = 0
// users.forEach(function(user){
// avgAge = avgAge+user.age/users.length;
// })
// console.log(Math.floor(avgAge));
//--------------------------------------------------

//==================================================
//✅ 3️⃣ filter()


//// 1️⃣ Easy:

// const nums = [10, 20, 5, 8, 30];
// // Sirf 10 se bade numbers filter karo.

// let newArry = nums.filter(function(num){
//    return num>10;
// })
// console.log(newArry);
//----------------------------------------------------

//// ✅2️⃣ Medium:

// const names = ["apple", "kiwi", "banana", "mango"];
// // Sirf 5 ya usse zyada letters wale fruits filter karo.

// let newName  = names.filter(function(value){
//     return value.length>=5;
// })

// console.log(newName);

//==================================================

////✅3️⃣ Medium:

// const users = [
//   { name: "Yugant", active: true },
//   { name: "Tanu", active: false },
//   { name: "Ravi", active: true }
// ];
// // Sirf active users filter karo.

// let newArry = users.filter(function(user){
//     return user.active ===true;
// })

// console.group(newArry);
//--------------------------------------------------



//// ✅5️⃣ Challenging:

// const data = [
//   { name: "A", marks: 80 },
//   { name: "B", marks: 55 },
//   { name: "C", marks: 92 }
// ];
// // 70+ marks wale students filter karke unke names return karo.

// let newData = data.filter(function(val){
//     return val.marks>70;
// })
// newData.forEach(function(val){
//     console.log(val.name);
// })
//====================================================
//✅ 4️⃣ map()

// // 1️⃣ Easy:

// const numbers = [1, 2, 3];
// // Har element ka double naya array banao.

// let newArry = numbers.map(function(number){
//     return number*number;
// })

// console.log(newArry);
//==================================================

// //✅ 2️⃣ Medium:

// const names = ["yugant", "tanu", "ravi"];
// // Har name ka first letter uppercase karo.
// let newName = names.map(function(name){
//     return name.charAt(0).toUpperCase()+name.slice(1);
// })
// console.log(newName);
//--------------------------------------------------

// //✅3️⃣ Medium-Hard:

// const nums = [10, 20, 30];
// // Har element me "Rs" jod kar string banao -> ["10 Rs", "20 Rs", ...]


// let newNums = nums.map(function(num){
//     return num+" " + "Rs";
// })

// console.log(newNums);
//--------------------------------------------------


//✅4️⃣ Hard:

// const products = [
//   { name: "Phone", price: 10000 },
//   { name: "Laptop", price: 50000 }
// ];
// Har product ka GST (18%) add karke naya array banao.

// let updtProduct = products.map(function(product){
//     let gstPrice =  product.price + (product.price*18)/100;
//     return {
//         name:product.name,
//         priceWithGst: gstPrice
//     }
// })
// updtProduct.forEach(function(product){
//     console.log(product);
// })
//--------------------------------------------------




//✅5️⃣ Challenging:

// const students = [
//   { name: "A", marks: 80 },
//   { name: "B", marks: 60 }
// ];
// // Map se result banao -> ["A: Pass", "B: Fail"] (passing = 70)

// let obj = students.map(function(student){
//     let status =student.marks>70?"pass":"Fail";
//     return `${student.name}: ${status}`;
// })
// console.log(obj)

//=================================================

//✅5️⃣ some()

//✅1️⃣ Easy:

// const numbers = [1, 2, 3, 4];
// // Check karo kya koi element > 3 hai?

// let ans  = numbers.some(function(number){
//     return number>3;
// })
// console.log(ans)

//--------------------------------------------------

////✅2️⃣ Medium:

// const users = [
//   { name: "A", online: false },
//   { name: "B", online: true }
// ];
// // Kya koi user online hai?
// let ans = users.some(function(user){
//     return user.online;
// })

// console.log(ans);

//--------------------------------------------------

////✅3️⃣ Medium-Hard:

// const numbers = [10, 20, 30, 40];
// // Kya koi number 25 se bada hai?

// let ans =  numbers.some(function(number){
//     return number >25;
// })
// console.log(ans);
//--------------------------------------------------


////✅4️⃣ Hard:

// const products = [
//   { name: "Phone", price: 15000 },
//   { name: "Laptop", price: 50000 }
// ];
// // Kya koi product 40k se mehenga hai?

// let ans  = products.some(function(product){
//     return product.price>40000;
// })
// console.log(ans);

//--------------------------------------------------

//✅5️⃣Challenging:

// const names = ["yugant", "Rahul", "tanu"];
// // Check karo kya koi name "r" se start hota hai?
// let ans  = names.some(function(name){
//     return name.charAt(0)==='r' || name.charAt(0)==='R';
// })

// console.log(ans);

//--------------------------------------------------
// /✅6️⃣ reduce()



// // ✅1️⃣ Easy:

// const nums = [1, 2, 3, 4];
// // Total sum nikalna hai.
// let ans = nums.reduce(function(acc,val){
//     return acc+val;
// },0)
// console.log(ans);

//--------------------------------------------------

// ✅2️⃣ Medium:

// const numbers = [5, 10, 15];
// // Average nikalna hai.

// let ans = numbers.reduce(function (acc, value) {
//     return (acc + value);

// }, 0)
// let avg = ans / numbers.length;
// console.log(avg)






//  ✅3️⃣ Medium:
// const strArr = ["Y", "U", "G", "A", "N", "T"];
// // reduce() se string join karke "YUGANT" banana hai.

// let ans  =strArr.reduce(function(acc , val){
//     return acc+val;
// },"")
// console.log(ans);
//--------------------------------------------------



//✅ 4️⃣ Hard:

// const nums = [1, 2, 3, 4];
// // reduce() se product (multiply sab numbers) nikalna hai.

// let multiply = nums.reduce(function(acc, value){
//     return acc*value;
// },1)
// console.log(multiply);
//--------------------------------------------------


// //✅ 5️⃣ Challenging:

// const users = [
//   { name: "A", salary: 10000 },
//   { name: "B", salary: 20000 },
//   { name: "C", salary: 30000 }
// ];
// // Total salary nikalni hai using reduce().

// let salary = users.reduce(function(acc,value){
//     return acc+value.salary;
// },0)
// console.log(salary);
//==================================================

// 🧩 ✅7️⃣ spread operator


// // ✅1️⃣ Easy:

// const arr1 = [1, 2];
// const arr2 = [3, 4];
// // Dono array ko merge karo.
// let arr3  = [...arr1,...arr2]
// console.log(arr3);

//--------------------------------------------------

// // ✅2️⃣ Medium:

// const user = { name: "Yugant" };
// // Spread se new object banao jisme city: "Delhi" bhi ho.

// const user1 = {...user}
// user1.city = "Delhi";
// console.log(user1.city);


//--------------------------------------------------


// ✅3️⃣ Medium:

// const numbers = [1, 2, 3];
// // Spread se new array banao jisme first me 0 aur last me 4 ho.
// const newArry=  [0,...numbers,4];
// console.log(newArry);

//--------------------------------------------------


// ✅4️⃣ Hard:

// const obj1 = { a: 1, b: 2 };
// const obj2 = { b: 3, c: 4 };
// // Spread se merge karo (check b ke overwrite hone pe kya hota hai)

//Ans -- jo b ki value baad me ayegi o overwrite kr degi

// const obj = {...obj2,...obj1}
// console.log(obj);
//--------------------------------------------------


// This Question is solved.


// //5️⃣ Challenging:

// const nested = [[1, 2], [3, 4]];
// // Spread se flatten karna hai -> [1, 2, 3, 4]


//--------------------------------------------------
// 🧩 8️⃣ slice()


// 1️⃣ Easy:

// const numbers = [10, 20, 30, 40, 50];
// // Middle ke 3 elements ka slice lo.
// let newArry = numbers.slice(1,4);

// console.log(newArry)
//--------------------------------------------------


// 2️⃣ Medium:

// const numbers = [1, 2, 3, 4, 5, 6];
// // Last 2 elements nikalne hain.
// let newArry = numbers.slice(4);
// console.log(newArry)
//--------------------------------------------------


// 3️⃣ Medium:

// const numbers = [1, 2, 3, 4, 5, 6];
// // 2nd se 5th index tak ka slice lo.

// let newArry = numbers.slice(1);
// console.log(newArry);
//--------------------------------------------------

// 4️⃣ Hard:

// const strings = ["Y", "U", "G", "A", "N", "T"];
// // Slice se "GAN" nikalna hai.

// let newStrings = strings.slice(2,5);
// let ans  = newStrings.reduce(function(acc , val){
//     return acc+val;
// },"")
// console.log(ans)

//--------------------------------------------------


// 5️⃣ Challenging:

const nums = [1, 2, 3, 4, 5, 6];
// slice() use karke array reverse karne ka logic likho (without reverse()).