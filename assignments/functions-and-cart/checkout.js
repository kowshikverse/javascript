function checkout(){
    console.log("Checking products...");
}

function payment(){
    console.log("Payment successful");
}

function invoice() {
    console.log("Invoice generated");
}

function processOrder(callback) {
    checkout();
    payment();
    callback();
}

processOrder(invoice);
