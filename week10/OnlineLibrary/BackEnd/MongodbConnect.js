const mongoose = require('mongoose');

console.log(`Mongoose installed version: ${mongoose.version}`);

const MONG_URI = process.env.MONG_URI || 'mongodb://localhost:27017/Alib';

async function connectDB() {
  try {
    await mongoose.connect(MONG_URI);
    console.log(`Connection successful to ${MONG_URI}`);
  } catch (error) {
    console.error(`Error occurred: ${error.message}`);
    process.exit(1);
  }
}

mongoose.connection.on('disconnected', () => {
  console.log('MongoDB disconnected');
});

mongoose.connection.on('error', (error) => {
  console.error(`MongoDB error: ${error.message}`);
});

process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('MongoDB connection closed due to app termination');
  process.exit(0);
});

module.exports = connectDB;