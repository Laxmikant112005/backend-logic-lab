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
