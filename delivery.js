// delivery.js - this program calculates delivery price. 
// Rules: orders equal or above 50 Gel get free delivery and members don't pay delivery price.

// data
const orderTotal = 20;
const distanceKm = 11;
const isMember = true;
let deliveryPrice;

// calculation
if (isMember) {
    deliveryPrice = 0;
}
else if (orderTotal >= 50 && distanceKm < 10) {
    deliveryPrice = 0;
}
else {
    deliveryPrice = 3 + distanceKm * 0.5;
}

// decision
let isDeliveryFree = deliveryPrice === 0;
let total = orderTotal + deliveryPrice;

// result
console.log(`Free delivery?: ${isDeliveryFree}\nYour order total: ${orderTotal}\n${deliveryPrice === 0 ? "No delivery fee" : "Delivery price: " + deliveryPrice}\nTotal to pay: ${total}`);