class Vehicle {
    constructor(brand) {
        this.brand = brand;
    }
    stop() {
        console.log(`${this.brand} stopped.`);
    }
}
class Car extends Vehicle {
    start() {
        console.log(`${this.brand} car started.`);
    }
}
const car = new Car("Toyota");
car.start();
car.stop();
export {};
