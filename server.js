const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Item = require('./models/Item');

const app = express();
app.use(cors());
app.use(express.json());

// Get all items
app.get('/api/items', async (req, res) => {
    const items = await Item.find();
    res.json(items);
});

// Add an item
app.post('/api/items', async (req, res) => {
    const newItem = await Item.create(req.body);
    res.json(newItem);
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    });