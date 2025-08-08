import { Request, Response } from 'express';
import { country } from '../services/random.service.js';
export const getContries = async (req: Request, res: Response) => {
  try {
    const user = await country();
    res.status(201).json(user);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};