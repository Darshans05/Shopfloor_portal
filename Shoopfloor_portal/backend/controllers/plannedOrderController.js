const sapService = require('../services/sapService');

const getPlannedOrders = async (req, res, next) => {
    try {
        const { month, year } = req.query;

        if (!month || !year) {
            return res.status(400).json({ success: false, error: 'Month and year are required' });
        }

        // Endpoint: /sap/opu/odata/SAP/ZG_SHOPPORTAL_DS_SRV/Z_SHOPPLANNEDORDER_DSSet?$filter=Zmonth eq '04' and Zyear eq '2026'
        const sapEndpoint = `/sap/opu/odata/SAP/ZG_SHOPPORTAL_DS_SRV/Z_SHOPPLANNEDORDER_DSSet?$filter=Zmonth eq '${month}' and Zyear eq '${year}'`;
        
        const response = await sapService.get(sapEndpoint);

        res.status(200).json({
            success: true,
            data: response.data.d.results || response.data.d
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { getPlannedOrders };
