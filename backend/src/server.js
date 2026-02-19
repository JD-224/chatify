import express from 'express';
import authRoutes from './Routes/auth.routes.js';
import messageRoutes from './Routes/massege.routes.js';
import path from 'path';



const app = express();

const _dirname = process.resolve();
app.listen(3000, () =>  
    
    

    console.log(`Server is running on port 3000`));

app.use('/api/auth', authRoutes);
app.use('/api/message', messageRoutes);

// make ready for deployment//
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(_dirname, 'frontend/build')));
    app.get('*', (_, res) => {
        res.sendFile(path.join(_dirname, 'frontend/build', 'index.html'));
    });
}   
 