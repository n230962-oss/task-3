let name;
let food_items;
let price=250;
var quantity;
const gstRate = 5;
const canteenName = "RGUKT Canteen";
function displayCanteen() {
 console.log(canteenName);
}
let count = 0;
let total = 0;
function addToCart(price) {
    count = count + 1;
    total = total + price;
    document.getElementById("count").innerHTML = count;
    document.getElementById("total").innerHTML = total;
}