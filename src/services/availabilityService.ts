export class AvailabilityService {
    private vehicles: Map<number, boolean>; // Map of vehicle ID to availability status

    constructor() {
        this.vehicles = new Map();
    }

    // Method to check availability of a vehicle
    public isVehicleAvailable(vehicleId: number): boolean {
        return this.vehicles.get(vehicleId) || false;
    }

    // Method to set availability of a vehicle
    public setVehicleAvailability(vehicleId: number, isAvailable: boolean): void {
        this.vehicles.set(vehicleId, isAvailable);
    }

    // Method to get all available vehicles
    public getAvailableVehicles(): number[] {
        const availableVehicles: number[] = [];
        this.vehicles.forEach((isAvailable, vehicleId) => {
            if (isAvailable) {
                availableVehicles.push(vehicleId);
            }
        });
        return availableVehicles;
    }
}