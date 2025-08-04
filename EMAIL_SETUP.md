# Email Setup Guide for Portfolio Contact Form

This guide explains how to set up all three email methods for your portfolio contact form.

## 🚀 Method 1: EmailJS (Recommended)

### Setup Steps:

1. **Sign up at [EmailJS](https://www.emailjs.com/)**
2. **Create an Email Service:**

   - Go to Email Services
   - Add Gmail or your preferred email service
   - Note your Service ID

3. **Create an Email Template:**

   - Go to Email Templates
   - Create a new template with variables: `{{to_email}}`, `{{from_name}}`, `{{from_email}}`, `{{message}}`
   - Note your Template ID

4. **Get your Public Key:**

   - Go to Account > API Keys
   - Copy your Public Key

5. **Update the code:**
   ```javascript
   // In App.jsx, replace these values:
   "YOUR_SERVICE_ID" → Your actual Service ID
   "YOUR_TEMPLATE_ID" → Your actual Template ID
   "YOUR_PUBLIC_KEY" → Your actual Public Key
   ```

## 🌐 Method 2: Netlify Forms

### Setup Steps:

1. **Deploy to Netlify:**

   - Push your code to GitHub
   - Connect to Netlify
   - Deploy your site

2. **Configure Forms:**

   - Netlify automatically detects the form
   - Go to Site Settings > Forms
   - Set up email notifications to `aracaj4@gmail.com`

3. **The form is already configured** in `public/index.html`

## ⚡ Method 3: Serverless Function

### Setup Steps:

1. **Deploy to Vercel/Netlify:**

   - The API function is already created at `api/send-email.js`

2. **Add Email Service Integration:**

   - Install SendGrid: `npm install @sendgrid/mail`
   - Get SendGrid API key
   - Add to environment variables

3. **Update the serverless function:**
   ```javascript
   // In api/send-email.js, uncomment and configure:
   const sgMail = require("@sendgrid/mail");
   sgMail.setApiKey(process.env.SENDGRID_API_KEY);
   await sgMail.send(emailData);
   ```

## 📧 Method 4: Email Client (Fallback)

### Already Working:

- Uses `mailto:` links
- Opens user's default email client
- No setup required

## 🔧 Environment Variables

Add these to your deployment platform:

```env
# For EmailJS
EMAILJS_SERVICE_ID=your_service_id
EMAILJS_TEMPLATE_ID=your_template_id
EMAILJS_PUBLIC_KEY=your_public_key

# For SendGrid (Serverless)
SENDGRID_API_KEY=your_sendgrid_key
```

## 🎯 Recommended Setup:

1. **Start with EmailJS** - easiest to set up
2. **Use Netlify Forms** as backup
3. **Keep mailto fallback** for reliability

## 🚨 Troubleshooting:

- **EmailJS not working?** Check your service/template IDs
- **Netlify Forms not sending?** Check spam folder
- **Serverless function failing?** Check API keys and deployment logs

## 📞 Support:

- EmailJS: [Documentation](https://www.emailjs.com/docs/)
- Netlify: [Forms Documentation](https://docs.netlify.com/forms/setup/)
- SendGrid: [API Documentation](https://sendgrid.com/docs/for-developers/sending-email/api-getting-started/)
