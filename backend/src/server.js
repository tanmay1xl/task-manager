import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

connectDB();

const app = express();

app.use(cors()); //app.use() adds middleware
app.use(express.json()); //express.json() allows backend to read JSON body

app.get('/',(req, res) => {    //app.get() create route
    res.send('API Running')

})

app.use('/api/auth', authRoutes);   // Every route inside authRoutes gets prefixed with /api/auth

const PORT = process.env.PORT || 5000;

   // Every route inside authRoutes gets prefixed with /api/auth

app.listen(PORT, () => {    //app.listen() starts server
    console.log(`Server running on port ${PORT}`);
});