class BankAccount {
    constructor(accountHolder, balance) {
        this.accountHolder = accountHolder;
        this.balance = balance;
        this.bankName = "Canara Bank";
    }
    deposit(amount) {
        this.balance += amount;
        console.log(`Deposited: Rs.${amount}`);
    }
    getBalance() {
        return this.balance;
    }
}
const account = new BankAccount("Shibam", 5000);
account.deposit(2000);
console.log(account.getBalance());
export {};
