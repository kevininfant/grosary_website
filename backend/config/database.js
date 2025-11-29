const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Build MongoDB URI from environment variables
    let mongoURI;
    
    if (process.env.MONGODB_URI) {
      // Use direct URI if provided
      mongoURI = process.env.MONGODB_URI;
    } else if (process.env.DB_CONNECTION_SECOND && process.env.DB_HOST_SECOND && process.env.DB_PORT_SECOND) {
      // Build URI from separate parameters
      const dbName = process.env.DB_NAME || 'grosary_db';
      mongoURI = `${process.env.DB_CONNECTION_SECOND}://${process.env.DB_HOST_SECOND}:${process.env.DB_PORT_SECOND}/${dbName}`;
    } else {
      throw new Error('MongoDB connection parameters not found in environment variables');
    }

    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.name}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
