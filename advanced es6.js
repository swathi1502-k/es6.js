//optional chaining(?.)
//oc safely accesses
//nested properties
//without op
//let faculty = {
  //  name:"ramesh"
//};
//console.log(faculty.address.city);

let faculty1 = {
    name:"ramesh"
};
//prevents the errors when property is not avaliable
console.log(faculty1.address?.city);

//nested example:
let employee ={
    personal:{
        name:"rahul"
    }
};
console.log(employee.personal?.location)

//optional chaining with the arrays
let colours = ["red","green"];
console.log(colours[0])
console.log(colours?.[5])

//ops with functions
let student3={

greet(){
    console.log("hello")
}
};
student3.greet?.()

//nullish coalescing(??)
//provides a default value
//"only" when the left value is
//null or undefined
//syntax:value??defaultvalue

//example:
let username = null;
console.log(username??"guest")

let city;
console.log(city??"somewhere on the earth")

// ||
let age = 0;
console.log(age ?? 18)

let score = null;
let result = score ?? 36;
console.log(result);


//react example:
//const uesrname1 = user?.name??"guest";

//const empolyee1 ={
  //  id:101,
   // name:"seema"
//};
//console.log(employee1.address?.city??"not available")

//old method/traditional method
let arr =[10,20,30,40]
for (let i = 0;i<arr.length;i++){
    console.log(arr[i]);
}

//new method
arr.forEach((num) =>{
    console.log(num)
})


//callback function:
//is a function passed as an arugument
//to another function
//callback function
function greet(name){
    console.log("hello"+name);
};
//higher order function
function process(callback){
    //calling callback
    callback("manish")
}
process(greet)

//callback using arrow function 
function process(callback){
    callback()
};
process(()=>{
    console.log("welcome students")
})

//higher order function:
//accepts another function as an arugument
//or
//returns another function

function calculate(operation,a,b){
    return operation(a,b)
}
function add(a,b){
    return a+b;
}
console.log(calculate(add,10,20));

//function multiple function
function substract(operation,a,b){
    return operation(a,b)
}
function sub(a,b){
    return a-b;
}
console.log(substract(sub,20,30));
function multiplication(operation,a,b){
    return operation(a,b)
} 
function multi(a,b){
    return a*b;
}
console.log(multiplication(multi,20,30));
function division(operation,a,b){
    return operation(a,b)
}
function div(a,b){
    return a%b;
}
console.log(division(div,20,50));



//for-each -->used for iterations
//syntax:array.foreach(function(element))
//});
let numbers =[10,20,30,40]
numbers.forEach(function(num){
    console.log(num)
});
//arrow function:
numbers.forEach(( index,num)=>{
    console.log(index,num)
})
//map():map(function,iterables)->python
//create a new array
//original array remains unchanged
let nums=[10,20,30]
let doubled = nums.map((num)=>{
    return num*2
});
console.log(doubled)

//let names = ["rahul","priya","vishnu"]
//use map to make all the 
//names to uppercase

let names = ["rahul", "priya", "vishnu"]
let upper = names.map(name =>name.toUpperCase())
console.log(upper);

//filter:returns elements
//satisfying the condition

let number = [10,20,30,40,50]
let even = number.filter(num =>
    num%2==0);
console.log(even)

//reduce():reduces the array
// into a single unit

let nums1=[10,20,30]
let sum = nums1.reduce((total,num)=>{
    return total+num;
},0)
console.log(sum) 

//find():returns first matching element
let value = nums1.find(num=>num>25);
console.log(value);

let students=[
    {id:1,name:"rahul"},
    {id:2,name:"dinesh"},
];
let student10 = students.find(s =>s.id==2);
console.log(student10)


//some():returns true if
//any element satisfies
console.log(nums1.some(num =>num>25))

//every():returns true if all 
//elements satisfy the condition
console.log(
    nums1.every(num => num>5)
);


//variable scopes
//function scopes:
function teacher(){
    var hello = 10;
    let age1 = 33;
    console.log(age1)
    console.log(hello)
}
teacher()
//console.log(age1)
//console.log(hello)

//block scope
//anything inside the {} is block scope

if(true){
    let city ="hydrebad";
    var country = "india";

}
console.log(city)
console.log(country)

//1.reassinging:var,let(const not reassinging)
//2.redeclearing:var(let,const not redeclered)
//3.scope :var block scope(let,const not having block scope)

if (true){
    var a =10;
    let b = 20;
    const c =30;
} 
console.log(a)
//console.log(b)
//console.log(c)

//closures:is created when an inner function
//remembers variables from its outer function
//even after outer function completes its execution

function outer(){
    let count = 0;
    function inner(){
        count++;
        console.log(count);
    }
    return inner;
}
const counter = outer();
counter()
counter()
counter()

//lexical enivornment:
//is created when ever a function is created
//stores :variables, function,
//refrence to the parent scope

//let x=10;
//fnction outer(){
  //  let y=20;
    //function inner(){
     //   console.log(x);
       // console.log(y);
    //}
    //inner();
//}
//outer();
//every function knows where it is created
//that is called lexical environement


// how js executes the code
     `
     javascript file\
           |
  execution context created
(enivornment where js code exeecutes)
           |
      code executes         
           |
    functions added to call stack(last in first out)
           |
      stack becomes empty
           |
        program ends


    -->every program:
     has a global execution context
    -->every function call creates
      function execution context 
example:
let a = 10;
function greet(){
console.log("hello")
};
greet()
             global execution context
                     |
                   greet()
                     |
             function execution context
                     |
                  removed
     
  1st phase:
  memory creation phases
  memory allocates 
  var a;
  function greet(){}
       |
  2nd phase:execution phase
  values are assigned
  and functions are executed
       |
  #call stack:keeps the track of the function
  LIFO--last in first out
     
  `