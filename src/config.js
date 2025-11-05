require('dotenv').config();
module.exports = {
  PORT: parseInt(process.env.PORT || '3005', 10),
  DATABASE_URL: process.env.DATABASE_URL || 'postgres://dev:dev@localhost:5432/delivery-servicedb',
  SERVICE_NAME: process.env.SERVICE_NAME || 'delivery-service',
  LOG_LEVEL: process.env.LOG_LEVEL || 'info'
};
