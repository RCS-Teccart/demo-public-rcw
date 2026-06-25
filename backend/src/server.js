import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { productRouter } from './controllers/productController.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/products', productRouter);
app.get('/health', (_, res) => res.json({ ok: true }));
const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Backend running on http://localhost:${port}`));
