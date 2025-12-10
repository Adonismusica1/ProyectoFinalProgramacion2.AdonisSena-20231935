import { Request, Response } from 'express';
import { Customer } from '../classes/Customer';

export class CustomerController {
    private customers: Customer[] = [];

    public addCustomer(req: Request, res: Response): void {
        const { name, email, phone } = req.body;
        const newCustomer = new Customer(this.customers.length + 1, name, email, phone);
        this.customers.push(newCustomer);
        res.status(201).json(newCustomer);
    }

    public updateCustomer(req: Request, res: Response): void {
        const { id } = req.params;
        const { name, email, phone } = req.body;
        const customer = this.customers.find(c => c.id === parseInt(id));

        if (customer) {
            customer.name = name || customer.name;
            customer.email = email || customer.email;
            customer.phone = phone || customer.phone;
            res.status(200).json(customer);
        } else {
            res.status(404).json({ message: 'Customer not found' });
        }
    }

    public getCustomer(req: Request, res: Response): void {
        const { id } = req.params;
        const customer = this.customers.find(c => c.id === parseInt(id));

        if (customer) {
            res.status(200).json(customer);
        } else {
            res.status(404).json({ message: 'Customer not found' });
        }
    }

    public getAllCustomers(req: Request, res: Response): void {
        res.status(200).json(this.customers);
    }
}