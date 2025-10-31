import express from 'express';
const app = express();
const port = 3000;
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import bodyParser from 'body-parser';
import { analyzeImageBuffer } from './controller.js';

dotenv.config();

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());
const upload = multer();



app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.post('/image', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No image file provided' });
        }

        const description = await analyzeImageBuffer(req.file.buffer);
        
        console.log('Sending description to frontend:', description);

        res.json({ 
            description: description,
            success: true 
        });
    } catch (error) {
        console.error('Error processing image:', error);
        res.status(500).json({ 
            error: error.message || 'Error processing image',
            success: false 
        });
    }
});


app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});