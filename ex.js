"My name is Sarah";
'I love coding';
"Good " + "morning!";           
"The answer is " + 42;          
7;
-100;
3.14;
0;
(8 + 2) * 5 - 10 / 2;          
15 % 4;                         
2 ** 4;                         
"I have " + 3 + " cats";        
"20" - 8;                       
"20" + 8;                       
"20" * 2;                       
"20" / 4;                       
const cityName = "Amman";
const pi = 3.14159;
let score = 0;
score = score + 10;
console.log(score);             
let playerName = "Ali";
playerName = playerName + " Hassan";
console.log(playerName);        
let favoriteColor;
console.log(favoriteColor);     
var oldStyle = "still works but avoid this";
let x = 5;
let y = x;
x = 99;
console.log(x);                 
console.log(y);                 
let userAge = 22;
let totalPrice = 150.5;
let isLoggedIn = true;
let $discountRate = 0.1;
let _tempValue = 42;
let calc1 = 5 + 3 * 2;                 
let calc2 = (5 + 3) * 2;               
let calc3 = 100 / (2 + 3) * 4 - 1;    
console.log(calc1);   
console.log(calc2);   
console.log(calc3);   
console.log("Program started");
let age = 20;
let personName = "Nour";
console.log(personName + " is " + age + " years old.");
console.log("Program finished");
const greetPerson = function (name) {
  return "Hey there, " + name + "!";
};
console.log(greetPerson("Layla"));    
console.log(greetPerson("Omar"));     
function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}
console.log(celsiusToFahrenheit(0));    
console.log(celsiusToFahrenheit(100));  
const calcRectangleArea = function (width, height) {
  return width * height;
};
console.log(calcRectangleArea(5, 3));   
console.log(calcRectangleArea(10, 7));  
const announceWinner = function (winner) {
  console.log("And the winner is... " + winner + "!");
};
announceWinner("Team A");  
const double = function (n) {
  return n * 2;
};
const triple = function (n) {
  return n * 3;
};
console.log(double(4) + triple(3));   
console.log(double(double(5)));       
console.log(Math.round(4.7));         
console.log(Math.round(4.3));         
console.log(Math.floor(4.9));         
console.log(Math.ceil(4.1));          
console.log(Math.max(3, 7, 2, 9));    
console.log(Math.min(3, 7, 2, 9));    
console.log(Math.abs(-15));           
const addBonus = function (salary) {
  salary = salary + 500;
  return salary;
};
let mySalary = 2000;
console.log(addBonus(mySalary));  
console.log(mySalary);            
let carOne = { brand: "Toyota", color: "Red" };
let carTwo = carOne;
carTwo.color = "Blue";
console.log(carOne.color);        
let listA = [1, 2, 3];
let listB = listA;
listB.push(4);
console.log(listA);               
let isMember = true;
let hasDiscount = false;
console.log(100 > 50);            
console.log(50 >= 50);            
console.log(20 < 10);             
console.log(10 <= 9);             
console.log("cat" === "cat");     
console.log("cat" === "Cat");     
console.log(7 !== "7");           
console.log(7 === "7");           
let temp = 22;
console.log(temp > 15 && temp < 30);   
console.log(temp > 15 && temp < 20);   
console.log(temp < 10 || temp > 20);   
console.log(temp < 10 || temp > 30);   
console.log(!isMember);               
const getGrade = function (mark) {
  if (mark >= 90) {
    return "A";
  } else if (mark >= 75) {
    return "B";
  } else if (mark >= 60) {
    return "C";
  } else if (mark >= 50) {
    return "D";
  } else {
    return "F";
  }
};
console.log(getGrade(95));  
console.log(getGrade(80));  
console.log(getGrade(55));  
console.log(getGrade(30));  
const checkAccess = function (username) {
  if (username) {
    return "Welcome, " + username;
  } else {
    return "Please enter a username";
  }
};
console.log(checkAccess("Sami"));  
console.log(checkAccess(""));      
console.log(checkAccess(0));       
const TAX_RATE = 0.15;
const calcTotal = function (price) {
  return price + price * TAX_RATE;  
};
console.log(calcTotal(100));   
console.log(calcTotal(200));   
const buildProfile = function (username, points) {
  const badge = points > 100 ? "Gold" : "Silver";  
  return username + " — Badge: " + badge;
};
console.log(buildProfile("Reem", 150));  
console.log(buildProfile("Hani", 50));   
const makeCounter = function (startValue) {
  let count = startValue;
  return function () {
    count++;
    return "Count: " + count;
  };
};
const counterA = makeCounter(0);
const counterB = makeCounter(10);
console.log(counterA());  
console.log(counterA());  
console.log(counterB());  
console.log(counterA());  
console.log(sayGoodbye("Tara"));  
function sayGoodbye(name) {
  return "Goodbye, " + name + "!";
}
console.log(myCity);   
var myCity = "Irbid";
console.log(myCity);   
let myCountry = "Jordan";
const multiplyTwo = function (a, b) {
  return a * b;
};
console.log(multiplyTwo(3, 4));  
const colors = ["red", "green", "blue", "yellow"];
const primes = [2, 3, 5, 7, 11, 13];
console.log(colors[0]);                   
console.log(colors[2]);                   
console.log(colors[colors.length - 1]);   
console.log(primes[10]);                  
colors[1] = "purple";
console.log(colors);   
colors[4] = "orange";
console.log(colors);   
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
console.log(matrix[1][2]);   
console.log(matrix[2][0]);   
const fruits2 = ["mango", "kiwi"];
fruits2.push("grape");
console.log(fruits2);   
fruits2.unshift("apple");
console.log(fruits2);   
fruits2.pop();
console.log(fruits2);   
fruits2.shift();
console.log(fruits2);   
const sentence = ["The", "sky", "is", "blue"];
console.log(sentence.join(" "));    
console.log(sentence.join("-"));    
const scores = [3, 1, 4, 1, 5, 9];
scores.reverse();
console.log(scores);   
const laptop = {
  brand: "Dell",
  model: "XPS 15",
  ram: 16,
  isAvailable: true,
};
console.log(laptop.brand);   
console.log(laptop.ram);     
console.log(laptop["model"]); 
const prop = "isAvailable";
console.log(laptop[prop]);    
console.log(laptop.prop);     
laptop.ram = 32;
laptop.storage = "512GB SSD";
console.log(laptop);
const university = {
  name: "Jordan University",
  location: {
    city: "Amman",
    country: "Jordan",
  },
  departments: ["CS", "Engineering", "Medicine"],
};
console.log(university.location.city);    
console.log(university.departments[0]);   
const calculator = {
  add: function (a, b) { return a + b; },
  subtract: function (a, b) { return a - b; },
};
console.log(calculator.add(10, 5));       
console.log(calculator.subtract(10, 5));  
const createStudent = function (name, grade, gpa) {
  return { name: name, grade: grade, gpa: gpa };
};
const student1 = createStudent("Lina", 11, 3.8);
const student2 = createStudent("Kareem", 10, 3.5);
console.log(student1);   
console.log(student2);   
let countdown = 5;
while (countdown > 0) {
  console.log("Countdown: " + countdown);
  countdown--;
}
console.log("Go!");
for (let n = 2; n <= 20; n += 2) {
  console.log(n);   
}
const animals = ["cat", "dog", "bird", "fish"];
for (let idx = 0; idx < animals.length; idx++) {
  console.log("Animal " + (idx + 1) + ": " + animals[idx]);
}
const squaredNumbers = [];
for (let n = 1; n <= 5; n++) {
  squaredNumbers.push(n * n);
}
console.log(squaredNumbers);   
for (let n = 1; n <= 10; n++) {
  if (n === 5) {
    console.log("Skipping 5");
    continue;
  }
  if (n === 8) {
    console.log("Stopping at 8");
    break;
  }
  console.log(n);
}
const myWord = "hello";
for (let idx = 0; idx < myWord.length; idx++) {
  console.log(myWord[idx].toUpperCase());
}
const phoneSpecs = {
  brand: "Samsung",
  model: "Galaxy S24",
  storage: "256GB",
  battery: "5000mAh",
};
for (const key in phoneSpecs) {
  console.log(key + ": " + phoneSpecs[key]);
}
const countKeys = function (obj) {
  let count = 0;
  for (const key in obj) {
    count++;
  }
  return "Total properties: " + count;
};
console.log(countKeys(phoneSpecs));   
const inventory = {
  item1: { name: "Notebook", qty: 50 },
  item2: { name: "Pen", qty: 200 },
  item3: { name: "Eraser", qty: 75 },
};
const findItem = function (itemName) {
  for (const key in inventory) {
    if (inventory[key].name === itemName) {
      return itemName + " found! Quantity: " + inventory[key].qty;
    }
  }
  return itemName + " not found in inventory.";
};
console.log(findItem("Pen"));       
console.log(findItem("Stapler"));   
const train = {
  car: "Engine",
  next: {
    car: "Car 1",
    next: {
      car: "Car 2",
      next: {
        car: "Car 3",
        next: null,
      },
    },
  },
};
const countCars = function (trainObj) {
  let count = 0;
  let current = trainObj;
  while (current !== null) {
    count++;
    current = current.next;
  }
  return "Total train cars: " + count;
};
console.log(countCars(train));   
const factorial = function (n) {
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * factorial(n - 1);
};
console.log(factorial(5));   
console.log(factorial(0));   
console.log(factorial(3));   
const power = function (base, exponent) {
  if (exponent === 0) {
    return 1;
  }
  return base * power(base, exponent - 1);
};
console.log(power(2, 8));   
console.log(power(3, 4));   
const reverseString = function (str) {
  if (str.length === 0) {
    return "";
  }
  return reverseString(str.slice(1)) + str[0];
};
console.log(reverseString("hello"));   
console.log(reverseString("Jordan"));  
console.log("Task 1: Start cooking");
console.log("Task 2: Chop vegetables");
console.log("Task 3: Boil water");
console.log("Task 4: Serve food");
console.log("Order placed");
setTimeout(function () {
  console.log("Food is ready! (took 2 seconds)");
}, 2000);
console.log("Waiting for food...");