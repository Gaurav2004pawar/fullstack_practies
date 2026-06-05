const user = {
    name: "John",
    address: {
        city: "Pune"
    },skill:{
        frontend:"yes"
        
    }
};

const copy = {
    ...user
};

copy.address.city = "Mumbai";
copy.skill.frontend="backend"

console.log(user.address.city);
console.log(user.skill.frontend)