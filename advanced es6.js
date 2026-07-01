//before es6
let student = {
    greet:function(){
        console.log("hello")
    }
};

student.greet()

//with es6
let student1 = {
    greet(){
        console.log("Hello")
    }
};

student1.greet()
let key = "course";
let student2 = {
    [key]:"MERN"

};
console.log(student2);

//optional Chaining ( ?.)
//optional chaining safely accesses
//nested properties
// let faculty ={
//     name:"Faiyaz"
// };
// //prevents the errors when property is not available
// //available
// console.log(faculty1.address?.city);


//Nested Example:
let employee ={
    personal:{
        name:"Faiyaz"
    }
};
console.log(employee.personal?.location)

//optional chaining with arrays
let colors = ["red","green"];

console.log(colors[0])
console.log(colors?.[5])

//opc with functions
let student3 ={
    greet(){
        console.log("Hello")
    }
};
student3.greet?.()

// root parameters -- its an three dots used for sum of n numbers when to say numbers one by one 

//Nullish coalescing(??)

//provides a default value "Only when  the left value is either null or undefined"
//syntax is: value??defaultvalue
//Example:
// let username = null;
// console.log(username??"Fayu")


//  ||
// let age = 0;
// console.log(age ?? 18)

// let score = null;
// let result = score ?? 36;
// console.log(result);

//react Example
// const username1 = user?.name??"Guest";

const employee1 = {
    id : 101,
    name : "sam"
};
console.log(employee1.address?.city??"Not available")


//Traditional method 
let arr = [10,20,30,40,50]
for (let i=0;i<arr.length;i++){
    console.log(arr[i]);
};

//New method 
arr.forEach((num) =>{
    console.log(num)
})

//call back function:
//is a function passed as an argument
//to another function

function greet(name){
    console.log("Hello"+name);

};
//Higher order function
function process(Callback){
    //calling callback
    Callback("Fayu")
}
process(greet)


//callback using arrow function
function process(callback){
    callback()
};
process(()=>{
    console.log("Welcome students")
})

//Higher order function: When u recieve aargument function
//accepts another function as an argument
// or
//retrurns another function

function calculate(operation,a,b){
    return operation(a,b)
}
function add(a,b){
    return a+b;
}
function sub(a,b){
    return a-b;
}
function mul(a,b){
    return a*b;
}
console.log(calculate(add,10,20));
console.log(calculate(sub,10,20));
console.log(calculate(mul,10,20));

//for-each --> usewd for iterations instead of while,dowhile for easy define
//syntax: array.foreach(function(element){
//});
let numbers = [10,20,30,40,50]
numbers.forEach(function(num){
    console.log(num)
});

//arrow function:
numbers.forEach((num,index)=>{
    console.log(index,num)   
})

//Map():map(function,iterables)-->python
//create a new array
//original array remains unchanged
let nums =[10,20,30,];
let doubled = nums.map((num)=>{
    return num*2
})
console.log(doubled)

let names = ["priya","riya","vishnu"];
let upper = names.map(name => 
    name.toUpperCase());

console.log(upper)

//filter()
let even = num1.filter 




let Students = [

    {id:1,name:"fayu"},
    {id:2,name:"dinesh"}
];
let Student10 = Students.find(s =>s.id==2);
console.log(Student10)

//some(): returns true if
//any element satifies
console.log(nums1.some(num => num >25))
//every():returns true if all 
//elements satisfy the condition
console.log(
    nums1.every(num => num>5)
);

//variable scope:
//function scope:
function teacher(){
    var hello = 10;
    let age = 22;
    console.log(age1)

}
teacher()
block scope:
//anything inside the{}is a block
if (true){
    //var can be access
    var city5 = "guntur";
    let age2 = 44;
    const frnd = "manish"
}
console.log(city5)
//console.log(frnd)
//console.log(age1)
//closes: it create when a inner function 
// remembers variables from its outter function 
// even after the outer function is executed
//example:
function outer(){
    let cout = 0;
    function inner(){
        cout++;
        console.log(cout);
    }
    return inner;
}
 const counter = outer()
 counter()
 counter()

 //lexical environment:
 //it is created whenever the function is created

 //stires:variables,functions,referance to the parent scope
 
// let x = 10;
// function outer() {
//     let y = 20;
//     function inner() {
//         console.log(x);
//         console.log(y);
//     }
//     inner();
// }
// outer();
//how java script executes the code
   `
      javascript file
            |
        execution context created (environment wherw js code executes)
            |
        code executes
            |
        function added to call stack(last in first out)
            |
        stack becomes empty
            |
        program will ends

        --> every program:
         global execution context
       
       every function call cretes
       function execution context
example:
let a = 10;
function greet(){
    console.log("hello")
}
greet();

                 global execution context
                    |
                greet()
                    |
                function execution context
                     |
                   removed      

