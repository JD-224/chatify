import express from 'express';
import authRoutes from './Routes/auth.routes.js';
import messageRoutes from './Routes/massege.routes.js';


const app = express();
app.listen(3000, () =>     
    console.log(`Server is running on port 3000`));

app.use('/api/auth', authRoutes);
app.use('/api/message', messageRoutes);
 