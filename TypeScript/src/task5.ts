class Employee {
    constructor(public name: string, public salary: number) {}

    getDetails(): void {
        console.log(`Employee: ${this.name}, Salary: ₹${this.salary}`);
    }
}

class Manager extends Employee {
    constructor(name: string, salary: number, public department: string) {
        super(name, salary);
    }

    getManagerDetails(): void {
        console.log(`${this.name} manages ${this.department}`);
    }
}

const manager = new Manager("Amit", 80000, "IT");

manager.getDetails();
manager.getManagerDetails();