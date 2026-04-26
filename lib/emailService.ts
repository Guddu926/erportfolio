import nodemailer from 'nodemailer';

interface EmailData {
  to: string;
  subject: string;
  template: 'quote' | 'contact';
  data: {
    name?: string;
    email?: string;
    phone?: string;
    age?: number;
    service?: string;
    message?: string;
    subject?: string;
  };
}

// Create transporter with Gmail
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: false
  }
});

// Verify connection
transporter.verify((error, success) => {
  if (error) {
    console.error('❌ Email configuration error:', error);
  } else {
    console.log('✅ Email service is ready to send messages');
  }
});

export async function sendEmailNotification({ to, subject, template, data }: EmailData) {
  // Check if email is configured
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log('⚠️ Email not configured. Skipping...');
    return;
  }

  let html = '';
  
  if (template === 'quote') {
    html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>New Quote Request</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 0; background-color: #f4f4f4; }
          .container { max-width: 600px; margin: 20px auto; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
          .header { background: linear-gradient(135deg, #ff6b35, #ff8c42); color: white; padding: 30px; text-align: center; }
          .header h1 { margin: 0; font-size: 24px; }
          .content { padding: 30px; }
          .field { margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 15px; }
          .label { font-weight: bold; color: #ff6b35; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
          .value { color: #333; font-size: 16px; margin-top: 5px; }
          .footer { background: #f9f9f9; padding: 20px; text-align: center; color: #999; font-size: 12px; }
          .badge { display: inline-block; background: #ff6b35; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; margin-top: 10px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📋 New Quote Request</h1>
            <div class="badge">NIWAX</div>
          </div>
          <div class="content">
            <div class="field">
              <div class="label">👤 Full Name</div>
              <div class="value">${data.name || 'Not provided'}</div>
            </div>
            <div class="field">
              <div class="label">📧 Email Address</div>
              <div class="value">${data.email || 'Not provided'}</div>
            </div>
            <div class="field">
              <div class="label">📞 Phone Number</div>
              <div class="value">${data.phone || 'Not provided'}</div>
            </div>
            <div class="field">
              <div class="label">🎂 Age</div>
              <div class="value">${data.age ? data.age + ' years' : 'Not provided'}</div>
            </div>
            <div class="field">
              <div class="label">🛠️ Service Required</div>
              <div class="value">${data.service || 'Not provided'}</div>
            </div>
            ${data.message ? `
            <div class="field">
              <div class="label">💬 Message</div>
              <div class="value">${data.message}</div>
            </div>
            ` : ''}
          </div>
          <div class="footer">
            <p>This request was submitted from NIWAX website</p>
            <p>Login to admin panel to manage all requests</p>
          </div>
        </div>
      </body>
      </html>
    `;
  } else if (template === 'contact') {
    html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>New Contact Message</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 0; background-color: #f4f4f4; }
          .container { max-width: 600px; margin: 20px auto; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
          .header { background: linear-gradient(135deg, #ff6b35, #ff8c42); color: white; padding: 30px; text-align: center; }
          .header h1 { margin: 0; font-size: 24px; }
          .content { padding: 30px; }
          .field { margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 15px; }
          .label { font-weight: bold; color: #ff6b35; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
          .value { color: #333; font-size: 16px; margin-top: 5px; line-height: 1.6; }
          .footer { background: #f9f9f9; padding: 20px; text-align: center; color: #999; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✉️ New Contact Message</h1>
          </div>
          <div class="content">
            <div class="field">
              <div class="label">👤 Name</div>
              <div class="value">${data.name || 'Not provided'}</div>
            </div>
            <div class="field">
              <div class="label">📧 Email</div>
              <div class="value">${data.email || 'Not provided'}</div>
            </div>
            <div class="field">
              <div class="label">📝 Subject</div>
              <div class="value">${data.subject || 'Not provided'}</div>
            </div>
            <div class="field">
              <div class="label">💬 Message</div>
              <div class="value">${data.message || 'Not provided'}</div>
            </div>
          </div>
          <div class="footer">
            <p>Reply to: ${data.email || 'No email provided'}</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  try {
    const mailOptions = {
      from: `"NIWAX Website" <${process.env.SMTP_USER}>`,
      to: to,
      subject: subject,
      html: html,
      replyTo: data.email
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully:', info.messageId);
    return info;
  } catch (error) {
    console.error('❌ Email sending failed:', error);
    throw error;
  }
}

// Auto-reply to customer
export async function sendAutoReply(data: { email: string; name: string }) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return;
  }

  const autoReplyHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f4f4f4; }
        .container { max-width: 500px; margin: 20px auto; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #ff6b35, #ff8c42); color: white; padding: 30px; text-align: center; }
        .header h2 { margin: 0; }
        .content { padding: 30px; }
        .btn { background: #ff6b35; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block; }
        .footer { background: #f9f9f9; padding: 20px; text-align: center; color: #999; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h2>Thank You for Contacting NIWAX</h2>
        </div>
        <div class="content">
          <p>Dear ${data.name || 'Customer'},</p>
          <p>Thank you for reaching out to us. We have received your request and our team will get back to you within 24 hours.</p>
          <p>In the meantime, feel free to:</p>
          <ul>
            <li>Check our portfolio</li>
            <li>Read our client testimonials</li>
            <li>Follow us on social media</li>
          </ul>
          <p>Best regards,<br><strong>NIWAX Team</strong></p>
        </div>
        <div class="footer">
          <p>© ${new Date().getFullYear()} NIWAX. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    await transporter.sendMail({
      from: `"NIWAX Team" <${process.env.SMTP_USER}>`,
      to: data.email,
      subject: "We've received your inquiry - NIWAX",
      html: autoReplyHtml,
    });
    console.log('✅ Auto-reply sent to customer:', data.email);
  } catch (error) {
    console.error('❌ Auto-reply failed:', error);
  }
}