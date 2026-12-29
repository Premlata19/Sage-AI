import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import mongoose from 'mongoose';
import chatRoutes from './Routes/chat.js';

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use("/api", chatRoutes);

const connectDB = async() =>{
  try{
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Connected with Database!");
  }
  catch(err){
    console.log("failed to connect with db",err);
  }
}

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on ${PORT}`);
    });
};

startServer();