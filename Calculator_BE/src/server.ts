import app from './app';
import { initializeDatabase } from './database/models';
import dotenv from 'dotenv';

dotenv.config();

const PORT = Number(process.env.PORT) || 5000;

const startServer = async () => {
  try {
    // 1. Connect to and synchronize MySQL Database
    await initializeDatabase();

    // 2. Start Express HTTP Server
    app.listen(PORT, () => {
      console.log(`Basic Calculator Backend running on port ${PORT}`);
      console.log(`API Endpoint: http://localhost:${PORT}/api/calculations`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
