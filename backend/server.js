
const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());

// Frontend connection
app.use(express.static(
    path.join(__dirname, '../frontend')
));

// Property data
let properties = [
    {
        id: 1,
        name: '2BHK Apartment',
        location: 'Chennai'
    },
    {
        id: 2,
        name: '3BHK House',
        location: 'Coimbatore'
    }
];

// Get properties
app.get('/api/properties', (req, res) => {
    res.json(properties);
});

// Add property
app.post('/api/properties', (req, res) => {
    const property = {
        id: Date.now(),
        name: req.body.name,
        location: req.body.location
    };

    properties.push(property);

    res.json({
        message: 'Property added successfully',
        property
    });
});

// Start server
app.listen(5000, '0.0.0.0', () => {
    console.log('Server running on port 5000');
});
