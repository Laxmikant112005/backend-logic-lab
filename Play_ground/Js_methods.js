// map() => create a new array and transform the elements from original array:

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