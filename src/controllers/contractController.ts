import { Request, Response } from 'express';
import { Contract } from '../classes/Contract';

export class ContractController {
    private contracts: Contract[] = [];

    public createContract(req: Request, res: Response): void {
        const { customerId, vehicleId, startDate, endDate } = req.body;
        const newContract = new Contract(this.contracts.length + 1, customerId, vehicleId, startDate, endDate, 'active');
        this.contracts.push(newContract);
        res.status(201).json(newContract);
    }

    public updateContract(req: Request, res: Response): void {
        const { id } = req.params;
        const { startDate, endDate, status } = req.body;
        const contract = this.contracts.find(c => c.id === parseInt(id));

        if (contract) {
            if (startDate) contract.startDate = startDate;
            if (endDate) contract.endDate = endDate;
            if (status) contract.status = status;
            res.status(200).json(contract);
        } else {
            res.status(404).json({ message: 'Contract not found' });
        }
    }

    public getContract(req: Request, res: Response): void {
        const { id } = req.params;
        const contract = this.contracts.find(c => c.id === parseInt(id));

        if (contract) {
            res.status(200).json(contract);
        } else {
            res.status(404).json({ message: 'Contract not found' });
        }
    }

    public getAllContracts(req: Request, res: Response): void {
        res.status(200).json(this.contracts);
    }
}