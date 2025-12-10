export class Customer {
    id: number;
    name: string;
    email: string;
    phone: string;

    constructor(id: number, name: string, email: string, phone: string) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }

    updateCustomerInfo(name: string, email: string, phone: string): void {
        this.name = name;
        this.email = email;
        this.phone = phone;
    }

    getCustomerDetails(): object {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            phone: this.phone
        };
    }
}