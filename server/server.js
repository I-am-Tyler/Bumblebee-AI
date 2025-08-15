import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { clerkMiddleware, requireAuth } from '@clerk/express'
import aiRouter from './route/aiRoute.js';
import connectCloudinary from './configs/cloudinary.js';
import userRouter from './route/userRoutes.js';


const app = express();

await connectCloudinary()

app.use(cors());
app.use(express.json());
app.use(clerkMiddleware())

app.get('/', (req, res) =>res.send('Server is running... '));

app.use(requireAuth())

app.use('/api/ai', aiRouter)
app.use('/api/user', userRouter)

 
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
export default app;