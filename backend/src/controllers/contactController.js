import Contact from '../models/Contact.js';
import { getDbStatus } from '../config/db.js';

const inMemoryContacts = [];

export const submitContact = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, subject, and message are required.',
      });
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    if (getDbStatus()) {
      const contact = await Contact.create({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone ? phone.trim() : '',
        subject: subject.trim(),
        message: message.trim(),
      });

      return res.status(201).json({
        success: true,
        message: 'Thank you! Your message has been stored and Samyak will respond shortly.',
        data: {
          id: contact._id,
          createdAt: contact.createdAt,
        },
      });
    }

    // Fallback storage when MongoDB daemon is offline
    const fallbackRecord = {
      _id: `local-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone ? phone.trim() : '',
      subject: subject.trim(),
      message: message.trim(),
      readStatus: false,
      createdAt: new Date().toISOString(),
    };
    inMemoryContacts.push(fallbackRecord);

    return res.status(201).json({
      success: true,
      source: 'fallback',
      message: 'Thank you! Your message has been received and logged.',
      data: {
        id: fallbackRecord._id,
        createdAt: fallbackRecord.createdAt,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to submit contact inquiry',
      error: error.message,
    });
  }
};
