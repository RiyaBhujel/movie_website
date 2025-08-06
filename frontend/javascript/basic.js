/*

function checkWeather(checkWeather) {
  //parameter
  // let checkWeather = "rainy";
  switch (checkWeather) {
    case "sunny":
      console.log("don't forget to wear sunscreen");
      break;
    case "windy":
      console.log("don't forget to wear windcheater");
      break;
    default:
      //   case "rainy":
      console.log("don't forget to take an umbrella");
      break;
  }
}
checkWeather("sunny"); //argument
checkWeather("rainy");
checkWeather("windy");*/

/*function sum(a, b, c) {
  sum = a + b + c;
  console.log("The sum is ", sum);
}
sum(2, 3, 4);

*/

/*

//ARROW FUNCTION
const sum = () => {}:   
const product => {};*/

/*const sum = (a, b, c) => {
  let result = a + b + c;
  return result;
};
console.log(sum(2, 4, 6));
const product = () => {};

*/

/*

//FOR LOOP
for (let i = 1; i < 100; i++) {
  if (i % 2 == 1) {
    console.log(i);
  }
}

 

//WHILE LOOP  
let i = 1;
while (i <= 100) {
  if (i % 2 == 1) {
    console.log(i);
  }
  i++;
}

 

//DO..WHILE LOOP
let i = 1;
do {
  if (i % 2 == 1) {
    console.log(i);
  }
  i++;
} while (i <= 100);

*/

/*
//ARRAY
     //FOR LOOP
let names = ["Tina", "Rahul", "Sanaya"];
console.log(names.length);
for (let i = 0; i < names.length; i++) {
  console.log(names[i], i);
}


//WHILE LOOP
let fruits = ["apple", "banana", "kiwi", "avocado"];
let i = 0;
while (i < fruits.length) {
  console.log(fruits[i], i);

  i++;
}



let fruits = ["apple", "banana", "orange"];
for (let name of fruits) { //Enhance loop
  console.log(fruits);
}



//OBJECT

let person = {
  age: 20,
  name: "Shova",
  weight: 55,
  gender: "female",
  eat: function () {
    console.log("Shova is eating");
  },
  dance: function () {
    console.log("Shova is dancing");
  },
  attendance: ["P", "A", "p", "p", "L", "VL"],
  colorCode: {
    Sunday: "Pink",
    Monday: "White",
    Tuesday: "Yellow",
    Wednesday: "Green",
    Thursday: "Red",
    Friday: "Blue",
    Saturday: "Black",
  },
};
console.log(`${person.name} was`, person.attendance[0], "on Sunday");
console.log(`${person.name} was`, person.colorCode.Friday, "on Friday");

*/

/*
//Variables

let temperature = 29;

if (temperature > 25) {
  console.log("It's hot outside!");
} else {
  console.log("The temperature is moderate or cool.");
}



let isRaining = true;

if (isRaining) {
  console.log("Take an umbrella.");
} else {
  console.log("No need for an umbrella.");
}

*/

const apiKey = "49fc6963";

const btn = document.getElementById("btn");

async function getData(movieName) {
  const response = await fetch(
    `https://www.omdbapi.com/?s=${movieName}&apikey=${apiKey}`
  );
  const data = await response.json(); //it converts json format to JavaScript Object
  console.log(data.Search);

  const card = document.createElement("div");
  const title = document.createElement("h1");
  //title.textContent =
}

btn.addEventListener("click", () => {
  const movieName = document.getElementById("movieName").value;
  getData(movieName);
});
