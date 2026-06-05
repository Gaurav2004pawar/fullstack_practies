function execute(callback) {
    callback();
}

function greet() {
    console.log("Hello!");
}

execute(greet);