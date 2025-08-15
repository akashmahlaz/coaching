import nodemailer from 'nodemailer';

// Email configuration
const transporter = nodemailer.createTransport({
  service: 'gmail', // You can change this to your preferred email service
  auth: {
    user: process.env.EMAIL_USER, // Your email
    pass: process.env.EMAIL_PASSWORD, // Your email password or app password
  },
});

// Alternative configuration for custom SMTP
// const transporter = nodemailer.createTransport({
//   host: process.env.SMTP_HOST,
//   port: parseInt(process.env.SMTP_PORT || '587'),
//   secure: process.env.SMTP_PORT === '465',
//   auth: {
//     user: process.env.SMTP_USER,
//     pass: process.env.SMTP_PASSWORD,
//   },
// });

interface EnrollmentEmailData {
  studentName: string;
  studentEmail: string;
  courseTitle: string;
  teacherName: string;
  enrollmentDate: Date;
  courseId: string;
  paymentId?: string;
}

export async function sendEnrollmentConfirmation(data: EnrollmentEmailData) {
  const {
    studentName,
    studentEmail,
    courseTitle,
    teacherName,
    enrollmentDate,
    courseId,
    paymentId
  } = data;

  // Check if required environment variables are set
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
    console.error('Email configuration missing: EMAIL_USER or EMAIL_PASSWORD not set');
    return { success: false, error: 'Email configuration missing' };
  }

  console.log('Attempting to send enrollment email to:', studentEmail);
  console.log('Email configuration check:');
  console.log('- EMAIL_USER:', process.env.EMAIL_USER ? 'Set' : 'Missing');
  console.log('- EMAIL_PASSWORD:', process.env.EMAIL_PASSWORD ? 'Set' : 'Missing');
  console.log('- NEXT_PUBLIC_APP_URL:', process.env.NEXT_PUBLIC_APP_URL || 'Not set, using localhost:3000');

  const emailHTML = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Course Enrollment Confirmation</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
          background-color: #f4f4f4;
        }
        .email-container {
          background-color: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 30px 20px;
          text-align: center;
        }
        .header h1 {
          margin: 0;
          font-size: 28px;
          font-weight: 600;
        }
        .header p {
          margin: 10px 0 0 0;
          opacity: 0.9;
        }
        .content {
          padding: 40px 30px;
        }
        .welcome-text {
          font-size: 18px;
          margin-bottom: 25px;
          color: #2c3e50;
        }
        .course-details {
          background-color: #f8f9fa;
          border-left: 4px solid #667eea;
          padding: 20px;
          margin: 25px 0;
          border-radius: 5px;
        }
        .course-details h3 {
          margin: 0 0 15px 0;
          color: #2c3e50;
          font-size: 20px;
        }
        .detail-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
          padding: 8px 0;
          border-bottom: 1px solid #e9ecef;
        }
        .detail-row:last-child {
          border-bottom: none;
        }
        .detail-label {
          font-weight: 600;
          color: #495057;
        }
        .detail-value {
          color: #6c757d;
        }
        .cta-button {
          display: inline-block;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 15px 30px;
          text-decoration: none;
          border-radius: 25px;
          font-weight: 600;
          text-align: center;
          margin: 25px 0;
          transition: transform 0.2s;
        }
        .cta-button:hover {
          transform: translateY(-2px);
        }
        .next-steps {
          background-color: #e8f4fd;
          border: 1px solid #b8e2f5;
          border-radius: 8px;
          padding: 20px;
          margin: 25px 0;
        }
        .next-steps h4 {
          margin: 0 0 15px 0;
          color: #0c5aa6;
        }
        .next-steps ul {
          margin: 0;
          padding-left: 20px;
        }
        .next-steps li {
          margin-bottom: 8px;
          color: #495057;
        }
        .footer {
          background-color: #2c3e50;
          color: white;
          padding: 30px 20px;
          text-align: center;
        }
        .footer p {
          margin: 5px 0;
          opacity: 0.8;
        }
        .social-links {
          margin: 20px 0;
        }
        .social-links a {
          color: white;
          text-decoration: none;
          margin: 0 10px;
          opacity: 0.8;
        }
        .support-info {
          background-color: #fff3cd;
          border: 1px solid #ffeaa7;
          border-radius: 8px;
          padding: 15px;
          margin: 20px 0;
          text-align: center;
        }
        @media (max-width: 600px) {
          body {
            padding: 10px;
          }
          .content {
            padding: 20px;
          }
          .detail-row {
            flex-direction: column;
          }
          .detail-label {
            margin-bottom: 5px;
          }
        }
      </style>
    </head>
    <body>
      <div class="email-container">
        <!-- Header -->
        <div class="header">
          <h1>🎉 Welcome to Prudence IAS!</h1>
          <p>Your UPSC journey begins now</p>
        </div>

        <!-- Main Content -->
        <div class="content">
          <div class="welcome-text">
            Dear ${studentName},
          </div>
          
          <p>Congratulations! You have successfully enrolled in your course. We're excited to be part of your UPSC preparation journey.</p>

          <!-- Course Details -->
          <div class="course-details">
            <h3>📚 Course Details</h3>
            <div class="detail-row">
              <span class="detail-label">Course Name:</span>
              <span class="detail-value">${courseTitle}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Instructor:</span>
              <span class="detail-value">${teacherName}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Enrollment Date:</span>
              <span class="detail-value">${enrollmentDate.toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</span>
            </div>
            ${paymentId ? `
            <div class="detail-row">
              <span class="detail-label">Payment ID:</span>
              <span class="detail-value">${paymentId}</span>
            </div>` : ''}
          </div>

          <!-- CTA Button -->
          <div style="text-align: center;">
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/courses/${courseId}" class="cta-button">
              🚀 Start Learning Now
            </a>
          </div>

          <!-- Next Steps -->
          <div class="next-steps">
            <h4>📋 What's Next?</h4>
            <ul>
              <li>Access your course materials immediately through your dashboard</li>
              <li>Join live classes as per the schedule</li>
              <li>Connect with fellow students in the course community</li>
              <li>Track your progress and complete assignments</li>
              <li>Reach out to your instructor for any doubts</li>
            </ul>
          </div>

          <!-- Support Information -->
          <div class="support-info">
            <strong>Need Help?</strong><br>
            Our support team is available 24/7 to assist you.<br>
            📧 Email: prudenceias@gmail.com | 📞 Phone: +91 81782 28610
          </div>

          <p>We wish you all the best in your UPSC preparation. Remember, success comes to those who are persistent and dedicated!</p>
          
          <p>Best regards,<br>
          <strong>The Prudence IAS Team</strong></p>
        </div>

        <!-- Footer -->
        <div class="footer">
          <p><strong>Prudence IAS</strong></p>
          <p>Your Gateway to UPSC Success</p>
          
          <div class="social-links">
            <a href="https://www.facebook.com/PRUDENCEIAS/">Facebook</a> |
            <a href="https://www.instagram.com/prudenceias.in/">Instagram</a> |
            <a href="https://www.linkedin.com/in/prudenceias">LinkedIn</a> |
            <a href="https://www.youtube.com/prudenceias">YouTube</a>
          </div>
          
          <p style="font-size: 12px; margin-top: 20px;">
            This email was sent to ${studentEmail}. If you have any questions, please contact our support team.
          </p>
        </div>
      </div>
    </body>
    </html>
  `;

  const emailText = `
    Welcome to Prudence IAS!
    
    Dear ${studentName},
    
    Congratulations! You have successfully enrolled in "${courseTitle}" with instructor ${teacherName}.
    
    Enrollment Details:
    - Course: ${courseTitle}
    - Instructor: ${teacherName}
    - Enrollment Date: ${enrollmentDate.toLocaleDateString()}
    ${paymentId ? `- Payment ID: ${paymentId}` : ''}
    
    You can start learning immediately by visiting: ${process.env.NEXT_PUBLIC_APP_URL}/courses/${courseId}
    
    What's Next?
    1. Access your course materials through your dashboard
    2. Join live classes as per the schedule
    3. Connect with fellow students
    4. Track your progress and complete assignments
    5. Reach out to your instructor for any doubts
    
    Need help? Contact us:
    Email: support@prudenceias.com
    Phone: +91 98765 43210
    
    Best regards,
    The Prudence IAS Team
  `;

  const mailOptions = {
    from: {
      name: 'Prudence IAS',
      address: process.env.EMAIL_USER || 'noreply@prudenceias.com'
    },
    to: studentEmail,
    subject: `🎉 Welcome to ${courseTitle} - Course Enrollment Confirmed`,
    text: emailText,
    html: emailHTML,
  };

  try {
    console.log('Sending email with options:', {
      from: process.env.EMAIL_USER,
      to: studentEmail,
      subject: `🎉 Welcome to ${courseTitle} - Course Enrollment Confirmed`
    });
    
    const info = await transporter.sendMail(mailOptions);
    console.log('Enrollment email sent successfully!');
    console.log('Message ID:', info.messageId);
    console.log('Response:', info.response);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Detailed email error:', error);
    if (error instanceof Error) {
      console.error('Error name:', error.name);
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error occurred' };
  }
}

interface LiveClassEmailData {
  studentName: string;
  studentEmail: string;
  courseTitle: string;
  teacherName: string;
  classTitle: string;
  meetingLink: string;
  startTime: Date;
}

export async function sendLiveClassNotification(data: LiveClassEmailData) {
  const {
    studentName,
    studentEmail,
    courseTitle,
    teacherName,
    classTitle,
    meetingLink,
    startTime
  } = data;

  // Check if required environment variables are set
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
    console.error('Email configuration missing: EMAIL_USER or EMAIL_PASSWORD not set');
    return { success: false, error: 'Email configuration missing' };
  }

  const emailHTML = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Live Class Starting Now!</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
          background-color: #f4f4f4;
        }
        .email-container {
          background-color: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
          background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
          color: white;
          padding: 30px 20px;
          text-align: center;
        }
        .header h1 {
          margin: 0;
          font-size: 28px;
          font-weight: 600;
        }
        .live-badge {
          background-color: #ff4757;
          color: white;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: bold;
          display: inline-block;
          margin-top: 10px;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.7; }
          100% { opacity: 1; }
        }
        .content {
          padding: 40px 30px;
        }
        .class-details {
          background-color: #fff5f5;
          border-left: 4px solid #ff6b6b;
          padding: 20px;
          margin: 25px 0;
          border-radius: 5px;
        }
        .join-button {
          display: inline-block;
          background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
          color: white;
          padding: 20px 40px;
          text-decoration: none;
          border-radius: 25px;
          font-weight: 600;
          font-size: 18px;
          text-align: center;
          margin: 25px 0;
          transition: transform 0.2s;
          box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
        }
        .join-button:hover {
          transform: translateY(-2px);
        }
        .urgent-notice {
          background-color: #fff3cd;
          border: 2px solid #ffc107;
          border-radius: 8px;
          padding: 20px;
          margin: 25px 0;
          text-align: center;
        }
        .detail-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
          padding: 8px 0;
          border-bottom: 1px solid #f1f2f6;
        }
        .detail-row:last-child {
          border-bottom: none;
        }
        .detail-label {
          font-weight: 600;
          color: #495057;
        }
        .detail-value {
          color: #6c757d;
        }
        .footer {
          background-color: #2c3e50;
          color: white;
          padding: 30px 20px;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div class="email-container">
        <!-- Header -->
        <div class="header">
          <h1>🔴 Live Class Alert!</h1>
          <div class="live-badge">● LIVE NOW</div>
        </div>

        <!-- Main Content -->
        <div class="content">
          <p><strong>Dear ${studentName},</strong></p>
          
          <div class="urgent-notice">
            <h3 style="margin: 0 0 10px 0; color: #856404;">⚡ Your teacher has started a live class!</h3>
            <p style="margin: 0; color: #856404;"><strong>Don't miss this opportunity to learn directly from your instructor.</strong></p>
          </div>

          <!-- Class Details -->
          <div class="class-details">
            <h3 style="margin: 0 0 15px 0; color: #d63031;">📚 Live Class Details</h3>
            <div class="detail-row">
              <span class="detail-label">Class Title:</span>
              <span class="detail-value"><strong>${classTitle}</strong></span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Course:</span>
              <span class="detail-value">${courseTitle}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Instructor:</span>
              <span class="detail-value">${teacherName}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Started At:</span>
              <span class="detail-value">${startTime.toLocaleString('en-IN', {
                timeZone: 'Asia/Kolkata',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })} IST</span>
            </div>
          </div>

          <!-- Join Button -->
          <div style="text-align: center;">
            <a href="${meetingLink}" class="join-button" target="_blank">
              🎥 Join Live Class Now
            </a>
          </div>

          <div style="background-color: #e3f2fd; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; color: #1565c0; text-align: center;">
              <strong>💡 Pro Tip:</strong> Keep your microphone muted when joining and use the chat for questions!
            </p>
          </div>

          <p><strong>Meeting Link:</strong> <a href="${meetingLink}" style="color: #0984e3; text-decoration: none;">${meetingLink}</a></p>
          
          <p>If you can't join right now, don't worry! The class recording (if available) will be shared later.</p>
          
          <p>Happy Learning!<br>
          <strong>The Prudence IAS Team</strong></p>
        </div>

        <!-- Footer -->
        <div class="footer">
          <p><strong>Prudence IAS</strong></p>
          <p>Your Gateway to UPSC Success</p>
          <p style="font-size: 12px; margin-top: 20px;">
            This email was sent to ${studentEmail} because you're enrolled in ${courseTitle}.
          </p>
        </div>
      </div>
    </body>
    </html>
  `;

  const emailText = `
    🔴 LIVE CLASS ALERT!
    
    Dear ${studentName},
    
    Your teacher ${teacherName} has started a live class!
    
    Class Details:
    📚 Class: ${classTitle}
    📖 Course: ${courseTitle}
    👨‍🏫 Instructor: ${teacherName}
    🕐 Started: ${startTime.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
    
    🎥 Join Now: ${meetingLink}
    
    Don't miss this opportunity to learn directly from your instructor!
    
    Best regards,
    The Prudence IAS Team
  `;

  const mailOptions = {
    from: {
      name: 'Prudence IAS - Live Class Alert',
      address: process.env.EMAIL_USER || 'noreply@prudenceias.com'
    },
    to: studentEmail,
    subject: `🔴 LIVE NOW: ${classTitle} | ${courseTitle}`,
    text: emailText,
    html: emailHTML,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Live class notification sent successfully to:', studentEmail);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending live class notification:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error occurred' };
  }
}

// Function to send welcome email to new users
export async function sendWelcomeEmail(name: string, email: string) {
  const emailHTML = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to Prudence IAS</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
          background-color: #f4f4f4;
        }
        .email-container {
          background-color: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 40px 20px;
          text-align: center;
        }
        .content {
          padding: 40px 30px;
        }
        .cta-button {
          display: inline-block;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 15px 30px;
          text-decoration: none;
          border-radius: 25px;
          font-weight: 600;
          text-align: center;
          margin: 25px 0;
        }
        .footer {
          background-color: #2c3e50;
          color: white;
          padding: 30px 20px;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div class="email-container">
        <div class="header">
          <h1>🎉 Welcome to Prudence IAS!</h1>
          <p>Your UPSC preparation journey starts here</p>
        </div>
        
        <div class="content">
          <p>Dear ${name},</p>
          
          <p>Welcome to Prudence IAS! We're thrilled to have you join our community of dedicated UPSC aspirants.</p>
          
          <p>Here's what you can do next:</p>
          <ul>
            <li>📚 Browse our comprehensive courses</li>
            <li>👥 Connect with expert instructors</li>
            <li>📊 Track your learning progress</li>
            <li>💬 Join our student community</li>
          </ul>
          
          <div style="text-align: center;">
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/courses" class="cta-button">
              🚀 Explore Courses
            </a>
          </div>
          
          <p>If you have any questions, our support team is here to help at support@prudenceias.com</p>
          
          <p>Best regards,<br><strong>The Prudence IAS Team</strong></p>
        </div>
        
        <div class="footer">
          <p><strong>Prudence IAS</strong></p>
          <p>Your Gateway to UPSC Success</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const mailOptions = {
    from: {
      name: 'Prudence IAS',
      address: process.env.EMAIL_USER || 'noreply@prudenceias.com'
    },
    to: email,
    subject: '🎉 Welcome to Prudence IAS - Start Your UPSC Journey!',
    html: emailHTML,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Welcome email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending welcome email:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error occurred' };
  }
}
