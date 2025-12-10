export function validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

export function validateRequiredFields(fields: Record<string, any>): boolean {
    return Object.values(fields).every(field => field !== null && field !== undefined && field !== '');
}

export function validateDateRange(startDate: Date, endDate: Date): boolean {
    return startDate < endDate;
}