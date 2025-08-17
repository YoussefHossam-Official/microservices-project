import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI).then(()=>console.log('DB connected for payment-service'));

app.get('/', (req,res)=>res.send('payment-service running'));

app.listen(process.env.PORT||5042, ()=>console.log('payment-service running on port', process.env.PORT||5042));
