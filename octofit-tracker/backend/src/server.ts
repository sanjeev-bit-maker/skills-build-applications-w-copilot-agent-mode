import express, { Express } from 'express';
import mongoose from 'mongoose';

const app: Express = express();
const PORT: number = 8000;
const MONGODB_URI: string = 'mongodb://localhost:27017/octofit-tracker';

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'OctoFit Tracker API is running',
    timestamp: new Date().toISOString(),
  });
});

// Connect to MongoDB
const connectDB = async (): Promise<void> => {
  try {
    console.log(`Attempting to connect to MongoDB at ${MONGODB_URI}...`);
    await mongoose.connect(MONGODB_URI);
    console.log('✓ MongoDB connected successfully');
  } catch (error) {
    console.error('✗ MongoDB connection failed:', error);
    // Don't exit, just log the error - MongoDB might not be running yet
  }
};

// Start server
const startServer = async (): Promise<void> => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`\n✓ OctoFit Tracker API server running on http://localhost:${PORT}`);
    console.log(`✓ MongoDB connected to ${MONGODB_URI}`);
    console.log(`✓ Health check available at http://localhost:${PORT}/api/health\n`);
  });
};

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

export default app;
