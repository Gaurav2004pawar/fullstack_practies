// Convert object into JSON string.


const user={
    name:"gaurav",
    age:23,
    course:"MERN"
}
const convert=JSON.stringify(user)
console.log(user,typeof convert)
console.log(convert)