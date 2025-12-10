export class Contract {
    id: number;
    customerId: number;
    vehicleId: number;
    startDate: Date;
    endDate: Date;
    status: string;

    constructor(id: number, customerId: number, vehicleId: number, startDate: Date, endDate: Date, status: string) {
        this.id = id;
        this.customerId = customerId;
        this.vehicleId = vehicleId;
        this.startDate = startDate;
        this.endDate = endDate;
        this.status = status;
    }

    createContract(): void {
        // Logic to create a new contract
    }

    updateContract(): void {
        // Logic to update an existing contract
    }

    retrieveContract(): void {
        // Logic to retrieve contract details
    }
}