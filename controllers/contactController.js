const nodemailer = require('nodemailer');
const Contact = require('../models/Contact');

const sendContact = async (req, res) => {
  const { name, email, service, budget, message } = req.body;

  if (!name || !email || !service || !message) {
    return res.status(400).json({ error: 'Please fill all required fields.' });
  }

  let savedToDb = false;

  try {
    const contact = new Contact({ name, email, service, budget, message });
    await contact.save();
    savedToDb = true;
    console.log('Saved to MongoDB:', name, email);
  } catch (dbErr) {
    console.warn('MongoDB save failed:', dbErr.message);
  }

  let emailSent = false;
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: `New Portfolio Inquiry from ${name}`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:2rem;">
            <h2 style="color:#C9A84C;">New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Service:</strong> ${service}</p>
            <p><strong>Budget:</strong> ${budget || 'Not specified'}</p>
            <p><strong>Message:</strong><br/>${message}</p>
            <hr/>
            <small>Saved to DB: ${savedToDb}</small>
          </div>
        `,
      });
      emailSent = true;
      console.log('Email sent to', process.env.EMAIL_USER);
    } catch (emailErr) {
      console.warn('Email failed:', emailErr.message);
    }
  }

  res.status(201).json({
    success: true,
    message: 'Message received! I will get back to you soon.',
  });
};

module.exports = { sendContact };
