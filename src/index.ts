// src/index.ts
import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

const port = process.env.PORT || 3001;
// const port =3005;
app.get('/', (req: Request, res: Response) => {
  res.send('Hello, TypeScript ESM!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});