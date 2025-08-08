// src/index.ts
import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import { getContries } from './controllers/random.controller.js';
dotenv.config();


const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const port = process.env.PORT || 3001;
app.get('/', (req: Request, res: Response) => {
  res.send('Hello, TypeScript ESM!');
});
app.get('/countries',async (req, res) => {
  try {
    const countries = await getContries(req, res);
    res.status(200).json(countries);
  } catch (error) {
    // res.status(500).json({ message: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});