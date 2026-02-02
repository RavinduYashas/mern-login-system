import expreess from 'express'; 
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import userRoute from "./routes/UserRoute.js";
import authRoute from "./routes/authntiRoute.js"
import cookieParser from 'cookie-parser';
dotenv.config();

mongoose.connect(process.env.MONGO).then(()=>{
    console.log('Connected to MongoDB successfully!!!');
}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});

const app = expreess();
app.use(expreess.json());
app.use(cookieParser());

app.listen(3000, () => {
  console.log('Server is running on port 3000!!!');
});

app.use('/api/user',userRoute);
app.use('/api/auth',authRoute);

// Error handling middleware
app.use((err, req, res, next) => {
  const statusCode = err.status || 500;
  const message = err.message || 'Internal Server Error';
  return res.status(statusCode).json({
    success: false,
    statusCode,
    message,
  });
});
