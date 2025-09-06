const asyncHandler = require('express-async-handler');
const Contact = require('../models/contactModel'); // Create this model

const createContactMessage = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    res.status(400).json({ message: 'All fields are required' });
    return;
  }

  const contact = await Contact.create({ name, email, message });
  if (contact) {
    res.status(201).json({ message: 'Message received!' });
  } else {
    res.status(400).json({ message: 'Invalid message data' });
  }
});

module.exports = { createContactMessage };