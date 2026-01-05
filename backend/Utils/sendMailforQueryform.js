import { adminNotificationTemplate, dailyReminderTemplate, otpEmailTemplate } from "../Config/EmailTempletes.js";
import transporter from "../Config/nodeMailer.js";

// export const sendAdminNotification = async (formData) => {
//     try {
//         // Debug: Check if admin email is configured
//         console.log('🔍 Checking admin email configuration...');
//         console.log('🔍 ADMIN_EMAIL from env:', process.env.ADMIN_EMAIL);
//         console.log('🔍 SENDER_EMAIL from env:', process.env.SENDER_EMAIL);

//         if (!process.env.ADMIN_EMAIL) {
//             console.warn('ADMIN_EMAIL not configured. Skipping admin notification.');
//             return true;
//         }

//         if (!process.env.SENDER_EMAIL) {
//             console.warn('SENDER_EMAIL not configured. Skipping admin notification.');
//             return true;
//         }

//         const mailOptions = {
//             from: `"Book Demo System" <${process.env.SENDER_EMAIL}>`,
//             to: process.env.ADMIN_EMAIL,
//             subject: `New Demo Request - ${formData.name}`,
//             html: adminNotificationTemplate(formData)
//         };

//         console.log('📧 Sending admin notification to:', process.env.ADMIN_EMAIL);
//         console.log('📧 Form data:', {
//             name: formData.name,
//             email: formData.email,
//             phone: formData.phoneNumber,
//             school: formData.schoolName
//         });

//         const result = await transporter.sendMail(mailOptions);
//         console.log('✅ Admin notification sent successfully:', result.messageId);
//         console.log('✅ Email response:', result.response);
//         return true;
//     } catch (error) {
//         console.error(' Error sending admin notification:', error);
//         console.error(' Error details:', {
//             code: error.code,
//             response: error.response,
//             command: error.command
//         });
//         return false;
//     }
// };

// export const sendDailyReminder = async (pendingRequests) => {
//     try {
//         if (!process.env.ADMIN_EMAIL) {
//             console.warn('ADMIN_EMAIL not configured. Skipping daily reminder.');
//             return true;
//         }

//         const mailOptions = {
//             from: `"Book Demo System" <${process.env.SENDER_EMAIL}>`,
//             to: process.env.ADMIN_EMAIL,
//             subject: `Daily Reminder: ${pendingRequests.length} Pending Demo Requests`,
//             html: dailyReminderTemplate(pendingRequests)
//         };

//         await transporter.sendMail(mailOptions);
//         console.log('Daily reminder sent successfully');
//         return true;
//     } catch (error) {
//         console.error('Error sending daily reminder:', error);
//         return false;
//     }
// };

// // For Career Page
// export const sendStatusEmail = async (to, subject, text) => {
//     try {
//         if (!to) {
//             throw new Error('No recipient defined for career email');
//         }

//         const info = await transporter.sendMail({
//             from: `"Aaklan HR" <${process.env.SENDER_EMAIL}>`,
//             to,
//             subject,
//             text,
//         });

//         console.log("Career email sent:", info.messageId);
//         return info;
//     } catch (error) {
//         console.error("Career email send error:", error);
//         throw error;
//     }
// };

 
// export const twentyFourHourReminderTemplate = (request) => {
//     const hoursPending = Math.floor((new Date() - new Date(request.createdAt)) / (1000 * 60 * 60));
//     const reminderNumber = (request.reminderCount || 0) + 1;
    
//     return `
//         <!DOCTYPE html>
//         <html>
//         <head>
//             <style>
//                 .container { max-width: 700px; margin: 0 auto; padding: 20px; font-family: Arial, sans-serif; }
//                 .header { background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%); padding: 30px; text-align: center; color: white; border-radius: 10px 10px 0 0; }
//                 .content { padding: 30px; background: #f9f9f9; border-radius: 0 0 10px 10px; }
//                 .info-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
//                 .info-table td { padding: 12px; border-bottom: 1px solid #ddd; }
//                 .info-table tr:last-child td { border-bottom: none; }
//                 .urgent { color: #e74c3c; font-weight: bold; background: #ffeaa7; padding: 15px; border-radius: 5px; text-align: center; margin: 20px 0; }
//                 .reminder-count { background: #e74c3c; color: white; padding: 5px 10px; border-radius: 3px; }
//             </style>
//         </head>
//         <body>
//             <div class="container">
//                 <div class="header">
//                     <h1>🚨 REMINDER #${reminderNumber}: Pending Request</h1>
//                 </div>
//                 <div class="content">
//                     <div class="urgent">
//                         This is reminder <span class="reminder-count">#${reminderNumber}</span> for a request pending for <strong>${hoursPending} hours</strong>
//                     </div>
                    
//                     <h2>Request Details:</h2>
//                     <table class="info-table">
//                         <tr><td><strong>Name:</strong></td><td>${request.name}</td></tr>
//                         <tr><td><strong>Email:</strong></td><td>${request.email}</td></tr>
//                         <tr><td><strong>Phone:</strong></td><td>${request.phoneNumber}</td></tr>
//                         <tr><td><strong>School:</strong></td><td>${request.schoolName}</td></tr>
//                         <tr><td><strong>City:</strong></td><td>${request.city}</td></tr>
//                         <tr><td><strong>Designation:</strong></td><td>${request.designation}</td></tr>
//                         <tr><td><strong>Interest:</strong></td><td>${request.scheduleCallFor}</td></tr>
//                         <tr><td><strong>Submitted:</strong></td><td>${new Date(request.createdAt).toLocaleString()}</td></tr>
//                         <tr><td><strong>Hours Pending:</strong></td><td><strong style="color: #e74c3c;">${hoursPending} hours</strong></td></tr>
//                         <tr><td><strong>Reminder Count:</strong></td><td><strong style="color: #e74c3c;">#${reminderNumber}</strong></td></tr>
//                     </table>
                    
//                     <p><strong>Message:</strong> ${request.message || 'No message provided'}</p>
                    
//                     <div style="margin-top: 20px; padding: 15px; background: #fff3cd; border-radius: 5px;">
//                         <strong>💡 Required Actions:</strong>
//                         <ul>
//                             <li>📞 Contact the person immediately</li>
//                             <li>📊 Update status to "resolved" or "rejected" in dashboard</li>
//                             <li>✅ Reminders will stop automatically when status is updated</li>
//                         </ul>
//                     </div>
                    
//                     <div style="margin-top: 15px; padding: 10px; background: #e8f4fd; border-radius: 5px;">
//                         <strong>ℹ️ Next Reminder:</strong> Will be sent in 1 minute if status remains pending
//                     </div>
//                 </div>
//             </div>
//         </body>
//         </html>
//     `;
// };

// export const send24HourReminder = async (request) => {
//     try {
//         // Validate admin email
//         if (!process.env.ADMIN_EMAIL) {
//             console.warn('ADMIN_EMAIL not configured. Skipping 24-hour reminder.');
//             return false;
//         }

//         const mailOptions = {
//             from: `"Book Demo System - URGENT" <${process.env.SENDER_EMAIL}>`,
//             to: process.env.ADMIN_EMAIL,
//             subject: `🚨 URGENT: 24-Hour Pending - ${request.name} from ${request.schoolName}`,
//             html: twentyFourHourReminderTemplate(request)
//         };

//         console.log('⏰ Sending 24-hour reminder for:', request.name);
//         const result = await transporter.sendMail(mailOptions);
//         console.log('✅ 24-hour reminder sent successfully');
//         return true;
//     } catch (error) {
//         console.error(' Error sending 24-hour reminder:', error);
//         return false;
//     }
// };




// USER CONFIRMATION EMAIL FUNCTION
export const sendUserConfirmation = async (userData) => {
    try {
        console.log('Preparing user confirmation email for:', userData.email);
        
        const mailOptions = {
            from: `"Aaklan Team" <${process.env.SENDER_EMAIL}>`,
            to: userData.email,
            subject: 'Demo Request Confirmed - Aaklan Platform',
            html: userConfirmationTemplate(userData)
        };

        console.log('Sending user confirmation email...');
        const result = await transporter.sendMail(mailOptions);
        console.log('User confirmation email sent successfully:', result.messageId);
        return true;
    } catch (error) {
        console.error(' Error sending user confirmation email:', error);
        return false;
    }
};

// USER CONFIRMATION EMAIL TEMPLATE
const userConfirmationTemplate = (userData) => {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Demo Request Confirmation</title>
        <style>
            body { 
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
                line-height: 1.6; 
                color: #333; 
                margin: 0; 
                padding: 0; 
                background-color: #f7f9fc; 
            }
            .container { 
                max-width: 600px; 
                margin: 0 auto; 
                background: #ffffff; 
                border-radius: 12px; 
                overflow: hidden; 
                box-shadow: 0 5px 20px rgba(0,0,0,0.1); 
            }
            .header { 
                background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%); 
                color: white; 
                padding: 40px 20px; 
                text-align: center; 
            }
            .logo { 
                font-size: 28px; 
                font-weight: bold; 
                margin-bottom: 10px; 
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
            }
            .content { 
                padding: 40px 30px; 
                background: #f9f9f9; 
            }
            .details-card { 
                background: white; 
                padding: 30px; 
                border-radius: 10px; 
                box-shadow: 0 3px 10px rgba(0,0,0,0.08); 
                margin: 25px 0; 
                border-left: 4px solid #4A90E2; 
            }
            .detail-row { 
                display: flex; 
                margin: 12px 0; 
                padding-bottom: 12px; 
                border-bottom: 1px solid #f0f0f0; 
            }
            .detail-label { 
                flex: 0 0 150px; 
                font-weight: 600; 
                color: #555; 
            }
            .detail-value { 
                flex: 1; 
                color: #222; 
            }
            .footer { 
                text-align: center; 
                padding: 25px; 
                color: #666; 
                font-size: 13px; 
                background: #f5f5f5; 
                border-top: 1px solid #eee; 
            }
            .thank-you { 
                font-size: 18px; 
                color: #2c3e50; 
                margin-bottom: 20px; 
            }
            .contact-info { 
                background: #e8f4fd; 
                padding: 15px; 
                border-radius: 8px; 
                margin: 20px 0; 
                border: 1px solid #d1e7ff; 
            }
            .highlight { 
                color: #4A90E2; 
                font-weight: 600; 
            }
            .emoji { 
                font-size: 20px; 
                margin-right: 8px; 
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <div class="logo">
                    <span></span> Aaklan Platform
                </div>
                <h1 style="margin: 10px 0 0;">Demo Request Confirmed!</h1>
                <p>We've received your request</p>
            </div>
            
            <div class="content">
                <p class="thank-you">Dear <span class="highlight">${userData.name}</span>,</p>
                <p>Thank you for choosing <strong>Aaklan Platform</strong> for your school! We have successfully received your demo request.</p>
                <p>Our dedicated team will contact you within <span class="highlight">24 hours</span> at the phone number you provided.</p>
                
                <div class="details-card">
                    <h3 style="margin-top: 0; color: #2c3e50;">Your Request Details</h3>
                    <div class="detail-row">
                        <div class="detail-label"><span class="emoji"></span>Request ID:</div>
                        <div class="detail-value">${userData.requestId}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label"><span class="emoji"></span>Date & Time:</div>
                        <div class="detail-value">${new Date(userData.createdAt).toLocaleString('en-IN', { 
                            timeZone: 'Asia/Kolkata',
                            dateStyle: 'medium',
                            timeStyle: 'short'
                        })}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label"><span class="emoji"></span>Your Name:</div>
                        <div class="detail-value">${userData.name}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label"><span class="emoji"></span>Email:</div>
                        <div class="detail-value">${userData.email}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label"><span class="emoji"></span>Phone:</div>
                        <div class="detail-value">${userData.phoneNumber}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label"><span class="emoji"></span>School Name:</div>
                        <div class="detail-value">${userData.schoolName || 'Not provided'}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label"><span class="emoji"></span>City:</div>
                        <div class="detail-value">${userData.city || 'Not provided'}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label"><span class="emoji"></span>Demo For:</div>
                        <div class="detail-value">${userData.scheduleCallFor}</div>
                    </div>
                </div>
                
                <div class="contact-info">
                    <h4 style="margin-top: 0; color: #2c3e50;"><span class="emoji"></span> Need Immediate Assistance?</h4>
                    <p><strong>Call us:</strong> <span class="highlight">+91-XXXXXXXXXX</span></p>
                    <p><strong>Email:</strong> <span class="highlight">support@aaklan.com</span></p>
                    <p><strong>Hours:</strong> Monday - Friday, 9 AM - 6 PM</p>
                </div>
                
                <p style="margin-top: 25px;">We're excited to show you how Aaklan Platform can transform your school's digital experience!</p>
                
                <p>Best regards,<br>
                <strong>The Aaklan Platform Team</strong></p>
            </div>
            
            <div class="footer">
                <p>© ${new Date().getFullYear()} Aaklan Platform. All rights reserved.</p>
                <p>This is an automated message. Please do not reply directly to this email.</p>
                <p>Address: Your Address, City, State - PIN Code</p>
            </div>
        </div>
    </body>
    </html>
    `;
};

// EXISTING ADMIN NOTIFICATION FUNCTION (Updated)
export const sendAdminNotification = async (formData) => {
    try {
        // Debug: Check if admin email is configured
        console.log('Checking admin email configuration...');
        console.log('ADMIN_EMAIL:', process.env.ADMIN_EMAIL);
        console.log('SENDER_EMAIL:', process.env.SENDER_EMAIL);

        if (!process.env.ADMIN_EMAIL) {
            console.warn('ADMIN_EMAIL not configured. Skipping admin notification.');
            return true;
        }

        if (!process.env.SENDER_EMAIL) {
            console.warn('SENDER_EMAIL not configured. Skipping admin notification.');
            return true;
        }

        const mailOptions = {
            from: `"Aaklan Demo System" <${process.env.SENDER_EMAIL}>`,
            to: process.env.ADMIN_EMAIL,
            subject: `New Demo Request - ${formData.name}`,
            html: adminNotificationTemplate(formData)
        };

        console.log('Sending admin notification to:', process.env.ADMIN_EMAIL);
        console.log('Form data:', {
            name: formData.name,
            email: formData.email,
            phone: formData.phoneNumber,
            school: formData.schoolName,
            city: formData.city,
            demoFor: formData.scheduleCallFor
        });

        const result = await transporter.sendMail(mailOptions);
        console.log('Admin notification sent successfully:', result.messageId);
        console.log('Email response:', result.response);
        return true;
    } catch (error) {
        console.error(' Error sending admin notification:', error);
        console.error(' Error details:', {
            code: error.code,
            response: error.response,
            command: error.command
        });
        return false;
    }
};

// EXISTING DAILY REMINDER FUNCTION
export const sendDailyReminder = async (pendingRequests) => {
    try {
        if (!process.env.ADMIN_EMAIL) {
            console.warn('ADMIN_EMAIL not configured. Skipping daily reminder.');
            return true;
        }

        const mailOptions = {
            from: `"Aaklan Demo System" <${process.env.SENDER_EMAIL}>`,
            to: process.env.ADMIN_EMAIL,
            subject: `Daily Summary: ${pendingRequests.length} Pending Demo Requests`,
            html: dailyReminderTemplate(pendingRequests)
        };

        await transporter.sendMail(mailOptions);
        console.log('Daily reminder sent successfully');
        return true;
    } catch (error) {
        console.error(' Error sending daily reminder:', error);
        return false;
    }
};

// EXISTING CAREER EMAIL FUNCTION
export const sendStatusEmail = async (to, subject, text) => {
    try {
        if (!to) {
            throw new Error('No recipient defined for career email');
        }

        const info = await transporter.sendMail({
            from: `"Aaklan HR" <${process.env.SENDER_EMAIL}>`,
            to,
            subject,
            text,
        });

        console.log("Career email sent:", info.messageId);
        return info;
    } catch (error) {
        console.error("Error sending career email:", error);
        throw error;
    }
};

// EXISTING 24-HOUR REMINDER TEMPLATE
export const twentyFourHourReminderTemplate = (request) => {
    const hoursPending = Math.floor((new Date() - new Date(request.createdAt)) / (1000 * 60 * 60));
    const reminderNumber = (request.reminderCount || 0) + 1;
    
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                .container { max-width: 700px; margin: 0 auto; padding: 20px; font-family: Arial, sans-serif; }
                .header { background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%); padding: 30px; text-align: center; color: white; border-radius: 10px 10px 0 0; }
                .content { padding: 30px; background: #f9f9f9; border-radius: 0 0 10px 10px; }
                .info-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                .info-table td { padding: 12px; border-bottom: 1px solid #ddd; }
                .info-table tr:last-child td { border-bottom: none; }
                .urgent { color: #e74c3c; font-weight: bold; background: #ffeaa7; padding: 15px; border-radius: 5px; text-align: center; margin: 20px 0; }
                .reminder-count { background: #e74c3c; color: white; padding: 5px 10px; border-radius: 3px; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>REMINDER #${reminderNumber}: Pending Request</h1>
                </div>
                <div class="content">
                    <div class="urgent">
                        This is reminder <span class="reminder-count">#${reminderNumber}</span> for a request pending for <strong>${hoursPending} hours</strong>
                    </div>
                    
                    <h2>Request Details:</h2>
                    <table class="info-table">
                        <tr><td><strong>Name:</strong></td><td>${request.name}</td></tr>
                        <tr><td><strong>Email:</strong></td><td>${request.email}</td></tr>
                        <tr><td><strong>Phone:</strong></td><td>${request.phoneNumber}</td></tr>
                        <tr><td><strong>School:</strong></td><td>${request.schoolName}</td></tr>
                        <tr><td><strong>City:</strong></td><td>${request.city}</td></tr>
                        <tr><td><strong>Designation:</strong></td><td>${request.designation}</td></tr>
                        <tr><td><strong>Interest:</strong></td><td>${request.scheduleCallFor}</td></tr>
                        <tr><td><strong>Submitted:</strong></td><td>${new Date(request.createdAt).toLocaleString()}</td></tr>
                        <tr><td><strong>Hours Pending:</strong></td><td><strong style="color: #e74c3c;">${hoursPending} hours</strong></td></tr>
                        <tr><td><strong>Reminder Count:</strong></td><td><strong style="color: #e74c3c;">#${reminderNumber}</strong></td></tr>
                    </table>
                    
                    <p><strong>Message:</strong> ${request.message || 'No message provided'}</p>
                    
                    <div style="margin-top: 20px; padding: 15px; background: #fff3cd; border-radius: 5px;">
                        <strong>Required Actions:</strong>
                        <ul>
                            <li>Contact the person immediately</li>
                            <li>Update status to "resolved" or "rejected" in dashboard</li>
                            <li>Reminders will stop automatically when status is updated</li>
                        </ul>
                    </div>
                    
                    <div style="margin-top: 15px; padding: 10px; background: #e8f4fd; border-radius: 5px;">
                        <strong>Next Reminder:</strong> Will be sent in 1 minute if status remains pending
                    </div>
                </div>
            </div>
        </body>
        </html>
    `;
};

// EXISTING 24-HOUR REMINDER FUNCTION
export const send24HourReminder = async (request) => {
    try {
        // Validate admin email
        if (!process.env.ADMIN_EMAIL) {
            console.warn('ADMIN_EMAIL not configured. Skipping 24-hour reminder.');
            return false;
        }

        const mailOptions = {
            from: `"Aaklan Demo System - URGENT" <${process.env.SENDER_EMAIL}>`,
            to: process.env.ADMIN_EMAIL,
            subject: `URGENT: 24-Hour Pending - ${request.name} from ${request.schoolName}`,
            html: twentyFourHourReminderTemplate(request)
        };

        console.log('Sending 24-hour reminder for:', request.name);
        const result = await transporter.sendMail(mailOptions);
        console.log('24-hour reminder sent successfully');
        return true;
    } catch (error) {
        console.error(' Error sending 24-hour reminder:', error);
        return false;
    }
};


