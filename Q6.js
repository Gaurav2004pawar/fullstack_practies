const user = {
    name: "John"
};

const copy = {
    ...user
};

copy.name = "Peter";

console.log(user.name);
console.log(copy)

// output is john