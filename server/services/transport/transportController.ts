import { Response } from 'express';
import { Transport, Student } from '../../models/index.js';
import { AuthRequest } from '../../middleware/auth.js';

export const getTransportInfo = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { studentId } = req.query;
    const query: any = {};

    if (req.user?.role === 'parent') {
      const students = await Student.find({ parentId: req.user?.id });
      query.studentId = { $in: students.map(s => s._id) };
    } else if (studentId) {
      query.studentId = studentId;
    }

    const transport = await Transport.find(query).populate('studentId', 'name grade section');
    res.json({ transport });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateLocation = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { transportId, latitude, longitude } = req.body;

    const transport = await Transport.findByIdAndUpdate(
      transportId,
      {
        currentLocation: {
          latitude,
          longitude,
          updatedAt: new Date(),
        },
      },
      { new: true }
    );

    res.json({ transport });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getLiveLocation = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { transportId } = req.params;
    const transport = await Transport.findById(transportId);

    if (!transport || !transport.currentLocation) {
      res.status(404).json({ message: 'Location not available' });
      return;
    }

    res.json({
      latitude: transport.currentLocation.latitude,
      longitude: transport.currentLocation.longitude,
      updatedAt: transport.currentLocation.updatedAt,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

