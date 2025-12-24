import express from 'express';
import {
  getInvestments,
  addInvestment,
  updateInvestment,
  deleteInvestment,
  getMarketDataController,
} from '../controllers/investmentController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getInvestments).post(protect, addInvestment);
router.route('/:id').put(protect, updateInvestment).delete(protect, deleteInvestment);
router.get('/market', getMarketDataController);

export default router;
