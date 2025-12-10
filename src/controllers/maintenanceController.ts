import { Request, Response } from 'express';
import { Maintenance } from '../classes/Maintenance';

export class MaintenanceController {
    private maintenanceRecords: Maintenance[] = [];

    public scheduleMaintenance(req: Request, res: Response): void {
        const { vehicleId, maintenanceDate, description, cost } = req.body;
        const newMaintenance = new Maintenance(vehicleId, maintenanceDate, description, cost);
        this.maintenanceRecords.push(newMaintenance);
        res.status(201).json(newMaintenance);
    }

    public getMaintenanceRecords(req: Request, res: Response): void {
        res.status(200).json(this.maintenanceRecords);
    }

    public getMaintenanceById(req: Request, res: Response): void {
        const { id } = req.params;
        const record = this.maintenanceRecords.find(m => m.id === id);
        if (record) {
            res.status(200).json(record);
        } else {
            res.status(404).json({ message: 'Maintenance record not found' });
        }
    }

    public updateMaintenance(req: Request, res: Response): void {
        const { id } = req.params;
        const index = this.maintenanceRecords.findIndex(m => m.id === id);
        if (index !== -1) {
            const { vehicleId, maintenanceDate, description, cost } = req.body;
            this.maintenanceRecords[index] = { ...this.maintenanceRecords[index], vehicleId, maintenanceDate, description, cost };
            res.status(200).json(this.maintenanceRecords[index]);
        } else {
            res.status(404).json({ message: 'Maintenance record not found' });
        }
    }

    public deleteMaintenance(req: Request, res: Response): void {
        const { id } = req.params;
        const index = this.maintenanceRecords.findIndex(m => m.id === id);
        if (index !== -1) {
            this.maintenanceRecords.splice(index, 1);
            res.status(204).send();
        } else {
            res.status(404).json({ message: 'Maintenance record not found' });
        }
    }
}