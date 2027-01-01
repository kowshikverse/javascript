const prices = [100, 250, 150, 500, 300, 80];

console.log("Original prices:", prices);

const increasedPrices = prices.map(price => price * 1.10);
console.log("Prices after 10% increase:", increasedPrices);

const expensiveProducts = prices.filter(price => price > 200);
console.log("Products above 200:", expensiveProducts);

const totalPrice = prices.reduce((total, price) => total + price, 0);
console.log("Total price:", totalPrice);