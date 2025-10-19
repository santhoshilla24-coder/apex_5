const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let otpStore = {};

app.post('/send-otp', async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000);
  otpStore[email] = otp;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'yourmail@gmail.com',
      pass: 'yourpassword'
    }
  });

  await transporter.sendMail({
    from: 'E-LearnX',
    to: email,
    subject: 'OTP Verification',
    text: `Your OTP is ${otp}`
  });

  res.send({ message: 'OTP sent!' });
});

app.post('/verify-otp', (req, res) => {
  const { email, otp } = req.body;
  if (otpStore[email] == otp) {
    res.send({ success: true });
  } else {
    res.send({ success: false });
  }
});

app.listen(5000, () => console.log('Server running on port 5000'));