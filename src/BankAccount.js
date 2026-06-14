export class BankAccount {
    constructor() {
        this.balance = 0;
    }

    deposit(ammount) {
        this.balance += ammount;
    }

    getBalance() {
        return this.balance;
    }
}