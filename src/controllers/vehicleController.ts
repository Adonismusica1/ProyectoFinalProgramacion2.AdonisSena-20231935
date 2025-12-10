export class VehicleController {
    constructor(private vehicleService: any) {}

    async addVehicle(req: any, res: any) {
        try {
            const vehicleData = req.body;
            const newVehicle = await this.vehicleService.addVehicle(vehicleData);
            res.status(201).json(newVehicle);
        } catch (error) {
            res.status(500).json({ message: 'Error adding vehicle', error });
        }
    }

    async updateVehicle(req: any, res: any) {
        try {
            const vehicleId = req.params.id;
            const vehicleData = req.body;
            const updatedVehicle = await this.vehicleService.updateVehicle(vehicleId, vehicleData);
            res.status(200).json(updatedVehicle);
        } catch (error) {
            res.status(500).json({ message: 'Error updating vehicle', error });
        }
    }

    async getVehicle(req: any, res: any) {
        try {
            const vehicleId = req.params.id;
            const vehicle = await this.vehicleService.getVehicle(vehicleId);
            if (vehicle) {
                res.status(200).json(vehicle);
            } else {
                res.status(404).json({ message: 'Vehicle not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving vehicle', error });
        }
    }

    async getAllVehicles(req: any, res: any) {
        try {
            const vehicles = await this.vehicleService.getAllVehicles();
            res.status(200).json(vehicles);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving vehicles', error });
        }
    }
}