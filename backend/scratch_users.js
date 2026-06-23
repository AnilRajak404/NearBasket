import mongoose from 'mongoose';
import 'dotenv/config';
import { User } from './models/userModel.js';

const run = async () => {
  await mongoose.connect(`${process.env.MONGO_URL}/near-basket`);
  const users = await User.find().lean();
  console.log(JSON.stringify(users, null, 2));
  await mongoose.disconnect();
};

run();
