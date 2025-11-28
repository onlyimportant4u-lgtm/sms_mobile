import { Response } from 'express';
import { Fee, Student } from '../../models/index.js';
import { AuthRequest } from '../../middleware/auth.js';

export const getFees = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { studentId } = req.query;
    const query: any = {};

    if (req.user?.role === 'parent') {
      // Parents can only see their children's fees
      const students = await Student.find({ parentId: req.user?.id });
      query.studentId = { $in: students.map(s => s._id) };
    } else if (studentId) {
      query.studentId = studentId;
    }

    const fees = await Fee.find(query).populate('studentId', 'name grade section');
    res.json({ fees });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getPaymentHistory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { studentId } = req.query;
    const fee = await Fee.findOne({ studentId });
    
    if (!fee) {
      res.json({ history: [] });
      return;
    }

    res.json({ history: fee.paymentHistory });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const processPayment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { feeId, amount, method, transactionId } = req.body;

    const fee = await Fee.findById(feeId);
    if (!fee) {
      res.status(404).json({ message: 'Fee not found' });
      return;
    }

    fee.paid += amount;
    fee.status = fee.paid >= fee.amount ? 'paid' : fee.dueDate < new Date() ? 'overdue' : 'pending';
    
    fee.paymentHistory.push({
      amount,
      paidAt: new Date(),
      method,
      transactionId,
    });

    await fee.save();

    res.json({ fee });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getPendingFees = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const fees = await Fee.find({ status: { $in: ['pending', 'overdue'] } })
      .populate('studentId', 'name grade section');
    
    res.json({ fees });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

