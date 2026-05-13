const axios = require('axios');
require('dotenv').config();

async function testConnection() {
    try {
        const url = `${process.env.SAP_BASE_URL}/sap/opu/odata/SAP/ZG_SHOPPORTAL_DS_SRV/Z_SHOPLOGIN_DSSet(Bname='01',Password='CHENNAI@123')?sap-client=100`;
        console.log("Requesting URL:", url);
        console.log("Using credentials:", process.env.SAP_USERNAME, "****");
        
        const response = await axios.get(url, {
            auth: {
                username: process.env.SAP_USERNAME,
                password: process.env.SAP_PASSWORD
            },
            headers: {
                'Accept': 'application/json'
            }
        });
        
        console.log("Success! Status:", response.status);
        console.log("Data:", JSON.stringify(response.data).substring(0, 500));
    } catch (error) {
        console.error("Failed!");
        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Headers:", error.response.headers);
            console.error("Data:", error.response.data);
        } else {
            console.error("Error message:", error.message);
        }
    }
}

testConnection();
