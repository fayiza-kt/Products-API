const dotenv = require('dotenv');
const express = require('express');
const productsRoutes = require('./routes/productsRoutes');

var cors = require('cors');
const logger = require('./middlewares/logger');

// Load env vars
dotenv.config({ path: './config/config.env' });

// Initialize express
const app = express();
const PORT = process.env.PORT || 5000;

//cors configuration
app.use(cors());

// Use the logger middleware
app.use(logger);

//static files 
app.use(express.static('public'));


app.use(express.json());

//use product routes
app.use('/api/v1/products', productsRoutes);

app.get('/', (req, res) => {
    res.send('Products API is running...');
});

app.listen(PORT, () => { 
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});