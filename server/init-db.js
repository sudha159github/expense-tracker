const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function initDB() {
    console.log('🔄 Initializing Expense Tracker Pro Database...');
    
    // Connect without database first to create it
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: 'root', // Using root to create the DB and user
        password: '', // User will likely need to change this if they have a password
        multipleStatements: true // Allow multiple statements
    });

    try {
        console.log('📁 Reading schema.sql...');
        const schema = fs.readFileSync(path.join(__dirname, '../database/schema.sql'), 'utf8');
        
        console.log('📁 Reading seed.sql...');
        const seed = fs.readFileSync(path.join(__dirname, '../database/seed.sql'), 'utf8');

        // Split by semicolon but be careful with triggers/procedures (not used here)
        const schemaStatements = schema.split(';').filter(s => s.trim());
        const seedStatements = seed.split(';').filter(s => s.trim());

        console.log('🚀 Executing schema...');
        for (let statement of schemaStatements) {
            await connection.query(statement);
        }

        console.log('🚀 Executing seed data...');
        for (let statement of seedStatements) {
            await connection.query(statement);
        }

        console.log('✅ Database initialized successfully!');
    } catch (err) {
        console.error('❌ Error during initialization:', err.message);
        console.log('\nTIP: If you have a root password, edit this script or use the CLI commands from the guide.');
    } finally {
        await connection.end();
    }
}

initDB();
