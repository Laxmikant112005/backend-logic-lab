// map() => create a new array and transform the elements from original array:

const e = require("express");
const {std_list} = require("../student-management/student_data");
const students = std_list();

const std = students.map((std) => {
    return std.name
})


console.log(std);


const srr = ['name', 'age', 20]

const list = srr.map((val) => {
    return val;
})

console.log(list);

// filter() => used to filter the element based on condition .

const top_per = students.filter((std) => {
    return std.percentage > 80;
})


const top_name = top_per.map((std) => {
    return std.name;
})
console.log(top_name);

// find() .

const fid = top_per.find((std) => {
    return std.age == 20;
})

console.log(fid);

// spice to add, delete and replace elements

// arr.splice(ind, num_del, ele_1, ele_2, ....... ele_n);

const arr = [10, 30, 40 ,50, 10, 70, 90]

// add 100 at last 

arr.splice(arr.length, 0, 90, 100)
arr.splice(1, 0, 20)

console.log(arr);

// Replace 10 with 60

arr.splice(5, 1, 60)

arr.splice(7, 1, 80)

console.log(arr);

// delet 90, 100, and 10

arr.splice(0, 1)

arr.splice(8, 2)

console.log(arr);


// slice 

console.log(`slicing ${arr.slice(1, 5)}`)

// join() 

const name = ["Kiran", "laxmi", "manju", "basu"]

console.log(name.join(" "));


// strings and its methods .. 

let str = "Hello well come to javascript 143";

console.log(str.toUpperCase());
console.log(str.toLowerCase());

console.log(str.includes("java"));
console.log(str.includes('Javascript'));

console.log(str.indexOf("e"));
console.log(str.lastIndexOf("e"));

console.log(str.startsWith("H"));
console.log(str.endsWith("e"));

console.log(str.slice(5, 15));
console.log(str.substring(5));

let len = str.length;

console.log(str.replace("javascript", "Java"));
console.log(str.replace("Well", ""));

console.log(str.replace(/[0-9]/g, ""));

let arr2 = str.split(" ");
let arr1 = str.split("");

console.log(arr2);
console.log(arr1);

console.log(arr2.join(" "));