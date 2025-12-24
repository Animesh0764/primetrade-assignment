import Joi from 'joi';
import Investment from '../models/Investment.js';
import { getMarketData as fetchMarketData } from '../services/marketService.js';

export const getInvestments = async (req, res, next) => {
  try {
    const investments = await Investment.find({ user: req.user._id });
    // console.log(investments)
    res.json(investments);
  } catch (err) {
    next(err);
  }
};

export const addInvestment = async (req, res, next) => {
  try {
    const schema = Joi.object({
      stockName: Joi.string().required(),
      amountInvested: Joi.number().required(),
      quantity: Joi.number().required(),
      purchaseDate: Joi.date().required(),
    });

    const { error } = schema.validate(req.body);
    if (error) {
      res.status(400);
      throw new Error(error.details[0].message);
    }

    const { stockName, amountInvested, quantity, purchaseDate } = req.body;

    const investment = new Investment({
      user: req.user._id,
      stockName,
      amountInvested,
      quantity,
      purchaseDate,
    });

    const createdInvestment = await investment.save();
    res.status(201).json(createdInvestment);
  } catch (err) {
    next(err);
  }
};

export const updateInvestment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const investment = await Investment.findById(id);

    if (!investment) {
      res.status(404);
      throw new Error('Investment not found');
    }

    if (investment.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('User not authorized');
    }

    const updatedInvestment = await Investment.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.json(updatedInvestment);
  } catch (err) {
    next(err);
  }
};

export const deleteInvestment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const investment = await Investment.findById(id);

    if (!investment) {
      res.status(404);
      throw new Error('Investment not found');
    }

    if (investment.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('User not authorized');
    }

    await investment.deleteOne();
    res.json({ message: 'Investment removed' });
  } catch (err) {
    next(err);
  }
};

export const getMarketDataController = async (req, res, next) => {
  try {
    const data = await fetchMarketData();
    res.json(data);
  } catch (err) {
    next(err);
  }
};
