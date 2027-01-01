function dis(num){
    return num * 0.10;
}
const discount = dis(1000);
console.log("Discount:", discount);
console.log("Amount after discount:", 1000 - discount);