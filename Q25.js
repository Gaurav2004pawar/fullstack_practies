// Convert JSON string back into JavaScript object.

const emp={
    'name':'gaurav',
    'email':'gaurav@gmail.com'
}
const convertJson =JSON.stringify(emp)
console.log(typeof convertJson )
const convertObject=JSON.parse(convertJson)
console.log(typeof convertObject)