const prompt = require("prompt-sync")();

let menu = [
    {
    itemName: "Espresso",
    itemPrice: 4,  
    },
    {
    itemName: "Latte",
    itemPrice: 7,
    },
    {
    itemName: "Cappuccino",
    itemPrice: 5,
    }
]

let itemName = prompt("Hi, What can we get you?: ")
let quantity = parseInt(prompt(`How many ${itemName}s do you want?: `))

for (let i = 0; i < menu.length; i++) {
    if (menu[i].itemName === itemName) {
        totalCost = menu[i].itemPrice * quantity;
        console.log(`Your total cost is £${totalCost}`)
    }
}