import { Response } from 'express';
import { Message, GroupChat, User } from '../../models/index.js';
import { AuthRequest } from '../../middleware/auth.js';

export const sendMessage = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { receiverId, text, groupId, attachments } = req.body;

    const message = await Message.create({
      senderId: req.user?.id,
      receiverId,
      text,
      groupId,
      attachments,
    });

    res.status(201).json({ message });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getMessages = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { receiverId, groupId } = req.query;

    let query: any = {};
    if (groupId) {
      query.groupId = groupId;
    } else if (receiverId) {
      query.$or = [
        { senderId: req.user?.id, receiverId },
        { senderId: receiverId, receiverId: req.user?.id },
      ];
    }

    const messages = await Message.find(query)
      .populate('senderId', 'name avatar')
      .populate('receiverId', 'name avatar')
      .sort({ createdAt: 1 });

    res.json({ messages });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getContacts = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userRole = req.user?.role;
    let contacts;

    if (userRole === 'parent') {
      // Parents can contact teachers
      contacts = await User.find({ role: 'teacher' }).select('name email avatar');
    } else if (userRole === 'teacher') {
      // Teachers can contact parents
      contacts = await User.find({ role: 'parent' }).select('name email avatar');
    } else {
      // Admins can contact everyone
      contacts = await User.find({ _id: { $ne: req.user?.id } }).select('name email avatar role');
    }

    res.json({ contacts });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createGroupChat = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, description, classId, members } = req.body;

    const groupChat = await GroupChat.create({
      name,
      description,
      classId,
      members: [req.user?.id, ...members],
      createdBy: req.user?.id,
    });

    res.status(201).json({ groupChat });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

