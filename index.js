/*
   JS Practice 1 - Delta
   JavaScript Basics and Array Methods
*/

// Question 1: Difference between var, let and const

function variableExample() 
{
    var a = 10;
    let b = 20;
    const c = 30;

    console.log("Question 1: Variables");
    console.log("Value of var:", a);
    console.log("Value of let:", b);
    console.log("Value of const:", c);
}

variableExample();

// Question 2: Create an array of fruits and return the second fruit

const fruits = ["Strawberry", "Banana", "Mango", "Orange", "Pineapple"];

function getSecondFruit() 
{
    return fruits[1];
}

console.log("\nQuestion 2: Second Fruit");
console.log("Second fruit is:", getSecondFruit());

// Question 3: Use push() and pop() methods

function modifyArray(arr) 
{
    arr.push("Pineapple");
    arr.pop();

    return arr;
}

const numbers1 = [10, 20, 30, 40];

console.log("\nQuestion 3: Push and Pop");
console.log("Modified array:", modifyArray(numbers1));

// Question 4: Square each number using map()

const numbers2 = [1, 2, 3, 4, 5];

function squareNumbers(arr) 
{
    return arr.map(function(num) 
    {
        return num * num;
    });
}

console.log("\nQuestion 4: Map Method");
console.log("Squared numbers:", squareNumbers(numbers2));

// Question 5: Filter out even numbers using filter()

const numbers3 = [1, 2, 3, 4, 5, 6, 7, 8, 9];

function getOddNumbers(arr) 
{
    return arr.filter(function(num)
     {
        return num % 2 !== 0;
    });
}

console.log("\nQuestion 5: Filter Method");
console.log("Odd numbers:", getOddNumbers(numbers3));

// Question 6: Create a person object and display a greeting

const person = 
{
    name: "Kritika",
    age: 23,
    occupation: "Student"
};

function greetPerson(person)
 {
    console.log(
        "Hello! My name is " + person.name +
        ". I am " + person.age +
        " years old and I am a " + person.occupation + "."
    );
}

console.log("\nQuestion 6: Person Object");
greetPerson(person);

// Question 7: Calculate the area of a rectangle

function calculateArea(rectangle) 
{
    return rectangle.width * rectangle.height;
}

const rectangle = 
{
    width: 10,
    height: 5
};

console.log("\nQuestion 7: Rectangle Area");
console.log("Area of rectangle:", calculateArea(rectangle));

// Question 8: Get object keys using Object.keys()

const student =
 {
    name: "Kritika",
    age: 23,
    course: "MCA",
    college: "MIT-WPU"
};

function getObjectKeys(obj)
{
    return Object.keys(obj);
}

console.log("\nQuestion 8: Object Keys");
console.log("Keys:", getObjectKeys(student));

// Question 9: Merge two objects using Object.assign()

function mergeObjects(obj1, obj2)
{
    return Object.assign({}, obj1, obj2);
}

const studentDetails = 
{
    name: "Kritika",
    course: "MCA"
};

const extraDetails = 
{
    age: 23,
    city: "Pune"
};

console.log("\nQuestion 9: Merge Objects");
console.log("Merged object:", mergeObjects(studentDetails, extraDetails));

// Question 10: Calculate sum using reduce()

const numbers4 = [10, 20, 30, 40, 50];

function calculateSum(arr)
 {
    return arr.reduce(function(total, num) 
    {
        return total + num;
    }, 0);
}

console.log("\nQuestion 10: Reduce Method");
console.log("Sum of numbers:", calculateSum(numbers4));
