export class Maintenance {
    id: number;
    vehicleId: number;
    maintenanceDate: Date;
    description: string;
    cost: number;

    constructor(id: number, vehicleId: number, maintenanceDate: Date, description: string, cost: number) {
        this.id = id;
        this.vehicleId = vehicleId;
        this.maintenanceDate = maintenanceDate;
        this.description = description;
        this.cost = cost;
    }

    scheduleMaintenance(maintenanceDate: Date, description: string, cost: number): void {
        this.maintenanceDate = maintenanceDate;
        this.description = description;
        this.cost = cost;
        // Logic to save maintenance record to the database
    }

    getMaintenanceRecords(): Maintenance[] {
        // Logic to retrieve maintenance records from the database
        return [];
    }
}