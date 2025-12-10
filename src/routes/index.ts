import express from 'express';
import vehicleController from '../controllers/vehicleController';
import customerController from '../controllers/customerController';
import contractController from '../controllers/contractController';
import maintenanceController from '../controllers/maintenanceController';

const router = express.Router();

// Vehicle routes
router.post('/vehicles', vehicleController.addVehicle);
router.get('/vehicles', vehicleController.getAllVehicles);
router.get('/vehicles/:id', vehicleController.getVehicleById);
router.put('/vehicles/:id', vehicleController.updateVehicle);
router.delete('/vehicles/:id', vehicleController.deleteVehicle);

// Customer routes
router.post('/customers', customerController.addCustomer);
router.get('/customers', customerController.getAllCustomers);
router.get('/customers/:id', customerController.getCustomerById);
router.put('/customers/:id', customerController.updateCustomer);
router.delete('/customers/:id', customerController.deleteCustomer);

// Contract routes
router.post('/contracts', contractController.createContract);
router.get('/contracts', contractController.getAllContracts);
router.get('/contracts/:id', contractController.getContractById);
router.put('/contracts/:id', contractController.updateContract);
router.delete('/contracts/:id', contractController.deleteContract);

// Maintenance routes
router.post('/maintenance', maintenanceController.scheduleMaintenance);
router.get('/maintenance', maintenanceController.getAllMaintenanceRecords);
router.get('/maintenance/:id', maintenanceController.getMaintenanceById);
router.put('/maintenance/:id', maintenanceController.updateMaintenance);
router.delete('/maintenance/:id', maintenanceController.deleteMaintenance);

export default router;