require('dotenv').config();

module.exports = {
  email: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  port: process.env.PORT || 5000,
  coreApiKey: process.env.CORE_API_KEY || '',
};
