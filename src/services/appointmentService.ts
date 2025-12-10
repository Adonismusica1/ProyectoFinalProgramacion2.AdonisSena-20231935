export class AppointmentService {
    private appointments: any[] = [];

    public createAppointment(appointment: any): void {
        this.appointments.push(appointment);
    }

    public updateAppointment(id: number, updatedAppointment: any): void {
        const index = this.appointments.findIndex(app => app.id === id);
        if (index !== -1) {
            this.appointments[index] = { ...this.appointments[index], ...updatedAppointment };
        }
    }

    public getAppointment(id: number): any | undefined {
        return this.appointments.find(app => app.id === id);
    }

    public getAllAppointments(): any[] {
        return this.appointments;
    }
}