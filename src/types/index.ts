export interface Vehicle {
    id: number;
    make: string;
    model: string;
    year: number;
    availability: boolean;
}

export interface Customer {
    id: number;
    name: string;
    email: string;
    phone: string;
}

export interface Contract {
    id: number;
    customerId: number;
    vehicleId: number;
    startDate: Date;
    endDate: Date;
    status: string;
}

export interface Maintenance {
    id: number;
    vehicleId: number;
    maintenanceDate: Date;
    description: string;
    cost: number;
}