class BankAccount {
    public accountHolder: string;
    private balance: number;
    protected bankName: string;

    constructor(accountHolder: string, balance: number) {
        this.accountHolder = accountHolder;
        this.balance = balance;
        this.bankName = "Canara Bank";
    }

    deposit(amount: number): void {
        this.balance += amount;
        console.log(`Deposited: Rs.${amount}`);
    }

    getBalance(): number {
        return this.balance;
    }
}

const account = new BankAccount("Shibam", 5000);

account.deposit(2000);
console.log(account.getBalance());

