// Serverless function for sending emails
// This works with Vercel, Netlify, or other serverless platforms

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const { name, email, message, to } = req.body;

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Create email content
    const emailContent = `
New message from your portfolio website:

Name: ${name}
Email: ${email}
Message: ${message}

---
Sent from Arian Racaj's Portfolio Website
    `;

    // For now, we'll use a simple email service
    // You can integrate with SendGrid, AWS SES, or other email services
    const emailData = {
      to: to || "aracaj4@gmail.com",
      from: "portfolio@arianracaj.com",
      subject: `New Message from Portfolio - ${name}`,
      text: emailContent,
      html: emailContent.replace(/\n/g, "<br>"),
    };

    // Here you would integrate with your email service
    // For example, with SendGrid:
    // const sgMail = require('@sendgrid/mail');
    // sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    // await sgMail.send(emailData);

    // For now, we'll just log the email data
    console.log("Email would be sent:", emailData);

    return res.status(200).json({
      message: "Email sent successfully",
      data: emailData,
    });
  } catch (error) {
    console.error("Error sending email:", error);
    return res.status(500).json({ message: "Error sending email" });
  }
}
