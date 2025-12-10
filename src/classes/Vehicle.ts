class Vehicle {
    id: number;
    make: string;
    model: string;
    year: number;
    availability: boolean;

    constructor(id: number, make: string, model: string, year: number, availability: boolean) {
        this.id = id;
        this.make = make;
        this.model = model;
        this.year = year;
        this.availability = availability;
    }

    checkAvailability(): boolean {
        return this.availability;
    }

    updateDetails(make: string, model: string, year: number, availability: boolean): void {
        this.make = make;
        this.model = model;
        this.year = year;
        this.availability = availability;
    }
}