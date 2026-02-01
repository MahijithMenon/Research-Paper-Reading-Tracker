import app from './app';
import { connectDB } from './utils/database';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`API available at http://localhost:${PORT}/api`);
  });
};

startServer();

process.on('unhandledRejection', (err: any) => {
  console.error('Unhandled Rejection:', err.message);
  process.exit(1);
});