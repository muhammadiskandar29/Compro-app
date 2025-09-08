import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: 'hugearnsbbb@gmail.com',
          pass: 'ehlpvuowjgbaxnrr'
        }
      });

      const { name, email, company, message } = req.body;

      const mailOptions = {
        from: 'hugearnsbbb@gmail.com',
        to: 'keyworld@hugearns.com',
        subject: `New Approach via Website from ${name}`,
        text: `
          Name: ${name}
          Email: ${email}
          Company: ${company}
          Message: ${message}
        `
      };

      await transporter.sendMail(mailOptions);
      res.status(200).json({ message: 'Email sent successfully' });
    } catch (error) {
      console.error('Error sending email:', error);
      res.status(500).json({ error: 'An error occurred while sending email' });
    }
  } else {
    res.status(405).json({ error: 'Method Not Allowed' });
  }
}
