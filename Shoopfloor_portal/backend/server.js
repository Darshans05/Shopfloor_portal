const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const loginRoutes = require('./routes/loginRoutes');
const plannedOrderRoutes = require('./routes/plannedOrderRoutes');
const productionOrderRoutes = require('./routes/productionOrderRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/login', loginRoutes);
app.use('/api/planned-orders', plannedOrderRoutes);
app.use('/api/production-orders', productionOrderRoutes);

// Error Handler Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
