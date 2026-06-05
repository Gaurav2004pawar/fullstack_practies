const user = {
    name: "John",
    address: {
        city: "Pune"
    }
};

// Deep Copy
const copy = structuredClone(user);

copy.address.city = "Mumbai";

console.log(user.address.city); // Pune
console.log(copy.address.city); // Mumbai