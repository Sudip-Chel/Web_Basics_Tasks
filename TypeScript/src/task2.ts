interface Payment {
    amount: number;
    method: "UPI" | "Card" | "Cash";
}

function processPayment(payment: Payment): void {
    console.log(`Processing ₹${payment.amount} via ${payment.method}`);
}

processPayment({ amount: 2000, method: "UPI" });
processPayment({ amount: 5000, method: "Card" });

processPayment({ amount: 10000, method: "Cash" });