
import express from 'express';
import 'dotenv/config';
import connectDB from './database/db.js';
import userRoute from './routes/userRoute.js';
import cors from 'cors'
import productRoute from './routes/productRoute.js';
import cartRoute from './routes/cartRoute.js';
import orderRoute from './routes/orderRoute.js';
import roleRoute from './routes/roleRoutes.js';
import { ensureDefaultRoles } from './seedRoles.js';



const  app  =  express();

const PORT = process.env.PORT || 8000;

//middleware
app.use(express.json());
app.use(cors({
    origin: true,
    credentials: true
}))
app.use('/api/v1/user',  userRoute);
app.use('/api/v1/product',  productRoute);
app.use('/api/v1/cart',  cartRoute);
app.use('/api/v1/orders',  orderRoute);
app.use('/api/v1/role', roleRoute);

//http://localhost:8000/api/v1/user/register

app.listen(PORT, async () => {
    await connectDB();
    await ensureDefaultRoles();
    console.log(`Server is running on port: ${PORT}`);
});
