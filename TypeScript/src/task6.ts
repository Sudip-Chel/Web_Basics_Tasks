abstract class Vehicle {
    constructor(public brand: string) {}

    abstract start(): void;

    stop(): void {
        console.log(`${this.brand} stopped.`);
    }
}

class Car extends Vehicle {
    start(): void {
        console.log(`${this.brand} car started.`);
    }
}

const car = new Car("Toyota");
car.start();
car.stop();