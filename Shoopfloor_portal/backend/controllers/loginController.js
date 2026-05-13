const sapService = require('../services/sapService');

const login = async (req, res, next) => {
    try {
        const { username, password } = req.body;
        
        if (!username || !password) {
            return res.status(400).json({ success: false, error: 'Username and password are required' });
        }

        // According to the prompt, we query the ODATA API:
        // /sap/opu/odata/SAP/ZG_SHOPPORTAL_DS_SRV/Z_SHOPLOGIN_DSSet(Bname='01',Password='CHENNAI@123')
        const sapEndpoint = `/sap/opu/odata/SAP/ZG_SHOPPORTAL_DS_SRV/Z_SHOPLOGIN_DSSet(Bname='${username}',Password='${password}')`;
        
        const response = await sapService.get(sapEndpoint);

        // Assuming SAP returns success data inside response.data.d
        if (response.data && response.data.d) {
            res.status(200).json({
                success: true,
                data: response.data.d,
                message: 'Login successful'
            });
        } else {
            res.status(401).json({ success: false, error: 'Invalid credentials' });
        }
    } catch (error) {
        if (error.response && error.response.status === 404) {
            return res.status(401).json({ success: false, error: 'Invalid credentials' });
        }
        next(error);
    }
};

module.exports = { login };
