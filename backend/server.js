const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const incidentRoutes = require('./routes/incidentRoutes');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/incidents', incidentRoutes);

// Test route
app.get('/', (req, res) => {
    res.send('CyberShield Backend is running!');
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'CyberShield API is healthy'
    });
});

// MongoDB connection
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected successfully');

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('MongoDB connection failed:', error.message);

        if (error.reason?.servers) {
            for (const [address, server] of error.reason.servers) {
                console.log('Server:', address);
                console.log('Server type:', server.type);
                console.log('Server error:', server.error?.message || 'No detailed error');
            }
        }

        process.exit(1);
    });
