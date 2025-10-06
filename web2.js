console.log(`hello world`);
let name = 'chris'
console.log('my name is', name);
const age = 10;
console.log('i am ',age);
console.log(`i like pizza`);

    //alerts
//window.alert(`this is an alert in x-education.com!`);

    // concatination

console.log(
    'my name is ' +
    name +
    ', i am ' +
    age +
    ' years old'
    );

    //template strings

console.log(`my name is ${name}, iam ${age} years old`);
const matter = 'anything that has weight and occupies space'
console.log(matter);

let letters = 'capital-letters'
console.log(letters.toUpperCase());
console.log(letters.length);

const phoneNumber = '09012345678'
console.log(phoneNumber);
console.log(phoneNumber.substring(1, 10));
let fruits = "'apple' 'grape' 'banana' 'melon''orange'";
console.log(fruits.split(','));

    //Arrays
const numbers = new Array(1,2,3,4,5,6,7,8,9,10);
console.log(numbers);
let food = ["rice", "beans", "meat", "fish", "yam"];
console.log(food[2]);
food[5] = "potato";
food.push("garri");
food.pop();
console.log(food);
console.log(Array.isArray(food));
console.log(food.indexOf("fish"));

    //object
const person = {
firstname: "josh",
surname: "brown",
age:20,
gender: "male",
hobbies: ["cooking", "soccer", "football", "eating", "sleeping"],
address: {street: "josh lane", city: "owerri", state: "imo"},
};   
console.log("person's data", person);
console.log(person.hobbies[1]);

    //CLASSWORK
console.log(person.firstname);
console.log(person.hobbies[3]);
console.log(person.address.city);
person.address.lga = "owerri-north"
person.email='joshbrown@hotmail.com'
console.log(person);

const todos = [
    {
        id: 1,
        text: "where are you going",
        isCompleted: true,
    },
    {
        id: 2,
        text: "i'm coming to ur house",
        isCompleted: false,
    },
    {
        id: 3,
        text: "bring it along",
        isCompleted: true,
    },
    {
        id: 4,
        text: "have mercy on me sir",
        isCompleted: false,
    },
];
console.log(todos);
console.log(todos[1].text);
console.log(todos[3].text);
console.log(todos[3].text.substring(0,10));   

    //LOOP-FOR LOOP
for (let i = 0; i < 11; i++) {
console.log(i)
};
    //WHILE LOOP
let i = 0;
while (i < 10) {
console.log(`while loop number:${i}`);
i++;
};
    //for (let i = 0; i < todos.length; i++) {
        //console.log(todos[i].text);
    //}
for (let todo of todos) {
console.log('todo:', todo.text);
}

    //FOR EACH
todos.forEach(function (josh) {
console.log(josh.isCompleted);
});

    //MAP
const text = todos.map(function (brown) {
return brown.text
});
console.log(text);
const todocompleted = todos.filter(function (queen) {
return queen.isCompleted
});
console.log(todocompleted);

//CONDITIONAL STATEMENT (if statement)

let x = 5;
const y = 10;
const z = "true"

if(x == '5'){
    console.log('x = 5');
}else console.log('x is not = 5');

    //OR "||"
if (x = 5 || y === 10){
    console.log("z");
}

if (x > 5 || y === 10){
    console.log("z");
}

if (x > 5 || y == 12 ){
    console.log("z");
}else console.log("no z, cause conditions did not meet");

    //AND "&&"
if (x > 5 && y === 10){
    console.log("z");
}else console.log('not true')

if (x = 5 && y === 10){
    console.log(z);
}

    //ternary Operator | THEN "?" | ELSE ":"
const xyz = x = 5 ? "X" : "Y";
console.log(xyz);

    //function
function addNumbers(a = 5, b = 10){
    return a + b;
}
console.log(addNumbers());

    //arrow function
let addNUM = (m = 1, n = 2) => {
    return n - m
};
console.log(addNUM());

    //DOM
    


