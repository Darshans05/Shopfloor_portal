const axios = require('axios');
require('dotenv').config();

const sapService = axios.create({
    baseURL: process.env.SAP_BASE_URL,
    auth: {
        username: process.env.SAP_USERNAME,
        password: process.env.SAP_PASSWORD
    },
    params: {
        'sap-client': '100'
    },
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

module.exports = sapService;
