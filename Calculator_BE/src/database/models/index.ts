import { sequelize } from '../config/sequelize';
import { CalculationHistory } from './calculationHistory';

export const initializeDatabase = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log('MySQL Database connection has been established successfully.');

    // sync() will create the table if it doesn't exist
    await sequelize.sync({ alter: false });
    console.log('Database models synchronized with MySQL.');
  } catch (error) {
    console.error('Unable to connect to the MySQL database:', error);
  }
};

export { sequelize, CalculationHistory };
