import { createConnection } from 'typeorm';

const connection = createConnection({
    type: 'postgres', // or your preferred database type
    host: 'localhost',
    port: 5432,
    username: 'your_username',
    password: 'your_password',
    database: 'vehicle_rental',
    entities: [
        // Add your entity classes here
    ],
    synchronize: true, // Set to false in production
    logging: false,
}).then(() => {
    console.log('Database connection established successfully.');
}).catch((error) => {
    console.error('Database connection error:', error);
});

export default connection;