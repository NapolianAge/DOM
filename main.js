/* let counter = 150;
  if (counter > 100) {
   document.querySelector(".counter").innerHTML= counter;
  } else {
  console.log(counter);
  }
let a = 68;
 let b = 99; 
  if (a + b > 15 ) {
 console.log("da");
  } else {
    console.log("no");
  }

  let goal = "7"
  let ball = 7;
      console.log(goal === ball); 

let i = 0;
 do {
  console.log(i);
  i++

 }
while (i < 3 ) {
  console.log(i);
  i++
}
for (let i = 0; i < 3; i++ ) {
  console.log(i);
}
//console.log(i)

let n = 0;

for (;;) {
  console.log(n++)
  if (n>10) break;
}
for (let i = 0; i < 10; i++) {
  if (i % 2 == 0) continue;
  console.log(i);
}


 for (let i = 2500; i <= 3000; i++) {
  if (i % 2 == 1)
    console.log(i);
 }

  let h = 50; 
 while(h >= 25 ) {
  console.log(h);
  h--
 }
  

 let f = 1;
do {
 console.log(f);
 f++
} while (f <= 50); 

for (let i = 1; i <= 3; i++) {
  for (let j -1; j <= 3; i++) {
    for (let k -1; k <= 3; k++) {
      console.log(let = "", i , )


    let m = 25;
 let w = Number(prompt("25"));

  switch (m === w) {
    case true:
    console.log("есть");
      break;
     case false:
      console.log("nu");
      break;
  }   
   let month = Number(prompt("12"));

switch (true) {
  case month >= 1 && month <= 3:
    console.log("Зима");
    break;

  case month > 3 && month <= 6:
    console.log("Весна");
    break;

  case month > 6 && month <= 9:
    console.log("Лето");
    break;

  case month > 9 && month <= 12:
    console.log("Осень");
    break;

  default:
    console.log("Не"); 
} */

/*let butt = document.querySelector(".butt");

 function one () {
  console.log()
 }

  one()
  butt.onclick = one; */

  /*let a = 8;
  let b = 9;

  function multiply () {
    return a * b;

    
  } 

   let c = multiply();
    console.log(c); */
     
    // function sum () {
      
    // }
    // const func = () => {

    // }

  //   const add = (a,b) => {
  //      return a+b
  //   }
  // result = add() 
  //  console.log("hello, " + "world");

//   const user = {
//     name: "Dmitry",
//     age: 30,
//     isAdmin: 300
//   }

//  user.login = "addd"
//   console.log(user.name);
   

// let A = "My first";

//  function oh () {
//   document.getElementById("output").textContent = A;
//  }
//   document.getElementById("mybtn").addEventListener("click", oh);



//   const buttons = document.querySelectorAll(".op");

// buttons.forEach(function(btn) {
//   btn.addEventListener("click", function() {
  
//   const a = Number(document.getElementById("num1").value);
//    const b = Number(document.getElementById("num2").value);
//     let sum = a + b;
// const op = this.textContent;

// switch (op) {
//   case "+":
//     sum = a + b;
//     break;

//   case "-":
//     sum = a - b;
//     break;

//   case "*":
//     sum = a * b;
//     break;
//     case "/":
//     sum = a / b;
//     break;
// }
//     document.getElementById("result").textContent = sum; 
// });
// });
// let arr = [10,20,30,40];

// const duuble = arr.map(function(num)) {
//   return num + 5 
// }}

// console.log(double);

const button = document.getElementById('btn');
const div = document.querySelector('.element');

button.addEventListener('click', function() {
    div.style.width = '300px';
    div.style.height = '200px';
});

const addBtn = document.getElementById('addBtn');
const removeBtn = document.getElementById('removeBtn');
const box = document.querySelector('.box');

addBtn.addEventListener('click', function() {
    box.classList.add('red', 'big', 'rotate');
});

removeBtn.addEventListener('click', function() {
    const classes = ['red', 'big', 'rotate'];

    for (let cls of classes) {
        if (box.classList.contains(cls)) {
            box.classList.remove(cls);
            break;
        }
    }
});