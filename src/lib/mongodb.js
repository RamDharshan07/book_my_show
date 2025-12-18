import mongoose from 'mongoose';

const MONGODB_URI ='mongodb+srv://ramdharshan07_db_user:Qm0jCoPkDjk3cWeR@cluster0.dqvydcb.mongodb.net/bookmyshow?appName=Cluster0'
//  'mongodb://localhost:27017/bookmyshow';

async function connectToDatabase() {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  return mongoose.connect(MONGODB_URI);
}

export default connectToDatabase;


//
//mongodb+srv://ramdharshan07_db_user:Qm0jCoPkDjk3cWeR@cluster0.dqvydcb.mongodb.net/?appName=Cluster0