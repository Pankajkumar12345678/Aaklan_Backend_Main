export const emailTemplates = {
  applicationConfirmation: (name, companyName = "Aaklna") => `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="x-apple-disable-message-reformatting">
        <title>Application Confirmation</title>
        <style>
            @media only screen and (max-width: 600px) {
                .container { width: 100% !important; }
                .content { padding: 20px !important; }
                .header-badge { padding: 15px !important; }
                h1 { font-size: 20px !important; }
            }
        </style>
    </head>
    <body style="margin: 0; padding: 20px; background-color: #f5f7fa; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #0B234A 0%, #1a3c6e 100%); border-radius: 12px;">
            <tr>
                <td style="padding: 3px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background: white; border-radius: 10px; box-shadow: 0 8px 25px rgba(11, 35, 74, 0.1);">
                        <tr>
                            <td style="padding: 40px;">
                                <!-- Header -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                                    <tr>
                                        <td align="center">
                                            <div style="background: linear-gradient(135deg, #0B234A, #1a3c6e); color: white; padding: 20px; border-radius: 10px; display: inline-block;">
                                                <h1 style="margin: 0; font-size: 24px; font-weight: 600; letter-spacing: 0.5px;">APPLICATION RECEIVED</h1>
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Content -->
                                <p style="color: #555; line-height: 1.6; font-size: 16px; margin-bottom: 20px;">
                                    Dear <strong style="color: #0B234A;">${name}</strong>,
                                </p>
                                
                                <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
                                    Thank you for applying to <strong style="color: #0B234A;">${companyName}</strong>. We have successfully received your application and will review it carefully.
                                </p>
                                
                                <div style="background: linear-gradient(135deg, rgba(234, 142, 10, 0.1), rgba(226, 34, 19, 0.05)); padding: 20px; border-radius: 8px; border-left: 4px solid #EA8E0A; margin: 25px 0;">
                                    <p style="color: #0B234A; margin: 0; font-weight: 600; font-size: 16px; text-align: center;">
                                        We'll get back to you within <strong>5-7 business days</strong>
                                    </p>
                                </div>
                                
                                <p style="color: #666; line-height: 1.6; margin-bottom: 30px;">
                                    In the meantime, feel free to explore more about our company and culture.
                                </p>
                                
                                <!-- Footer -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
                                    <tr>
                                        <td align="center">
                                            <p style="color: #888; font-size: 14px; margin: 0;">
                                                Need assistance? Contact us at 
                                                <a href="mailto:hr@${companyName.toLowerCase().replace(/\s+/g, '')}.com" 
                                                   style="color: #0B234A; text-decoration: none; font-weight: 600;">
                                                   hr@${companyName.toLowerCase().replace(/\s+/g, '')}.com
                                                </a>
                                            </p>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Signature -->
                                <p style="color: #333; font-weight: 600; margin-top: 30px;">
                                    Best regards,<br>
                                    <span style="color: #0B234A; font-weight: 700;">HR Team</span><br>
                                    <span style="color: #666; font-size: 14px;">${companyName}</span>
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
  `,

  screeningTopic: (name, topic, videoLink, companyName = "Our Company") => `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="x-apple-disable-message-reformatting">
        <title>Next Step: Screening Round</title>
        <style>
            @media only screen and (max-width: 600px) {
                .container { width: 100% !important; }
                .content { padding: 20px !important; }
                .btn { display: block !important; width: 100% !important; }
            }
        </style>
    </head>
    <body style="margin: 0; padding: 20px; background-color: #f5f7fa; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #EA8E0A 0%, #f0a32c 100%); border-radius: 12px;">
            <tr>
                <td style="padding: 3px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background: white; border-radius: 10px; box-shadow: 0 8px 25px rgba(234, 142, 10, 0.1);">
                        <tr>
                            <td style="padding: 40px;">
                                <!-- Header -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                                    <tr>
                                        <td align="center">
                                            <div style="background: linear-gradient(135deg, #EA8E0A, #f0a32c); color: white; padding: 25px; border-radius: 10px;">
                                                <h1 style="margin: 0; font-size: 24px; font-weight: 600;">NEXT STEP: SCREENING ROUND</h1>
                                                <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.95;">Congratulations! </p>
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Greeting -->
                                <p style="color: #555; line-height: 1.6; font-size: 16px; margin-bottom: 20px;">
                                    Dear <strong style="color: #0B234A;">${name}</strong>,
                                </p>
                                
                                <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
                                    Your application has impressed our team and you've been shortlisted for the next round at <strong style="color: #0B234A;">${companyName}</strong>!
                                </p>
                                
                                <!-- Topic Section -->
                                <div style="background: #fff8f0; padding: 20px; border-radius: 8px; border: 2px solid #EA8E0A; margin: 25px 0;">
                                    <h3 style="color: #EA8E0A; margin-top: 0; margin-bottom: 10px; font-size: 18px;">YOUR SCREENING TOPIC</h3>
                                    <p style="color: #0B234A; font-weight: 600; font-size: 16px; margin: 0; line-height: 1.5;">
                                        ${topic}
                                    </p>
                                </div>
                                
                                <p style="color: #666; line-height: 1.6; margin-bottom: 25px;">
                                    Please record a <strong>3-5 minute video</strong> addressing this topic. Be authentic and showcase your thought process.
                                </p>
                                
                                <!-- CTA Button -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0; text-align: center;">
                                    <tr>
                                        <td>
                                            <a href="${videoLink}" 
                                               style="background: linear-gradient(135deg, #EA8E0A, #f0a32c); 
                                                      color: white; 
                                                      padding: 15px 35px; 
                                                      text-decoration: none; 
                                                      border-radius: 8px; 
                                                      font-weight: 600; 
                                                      display: inline-block; 
                                                      box-shadow: 0 4px 15px rgba(234, 142, 10, 0.3);
                                                      font-size: 16px;">
                                                SUBMIT VIDEO RESPONSE
                                            </a>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Deadline -->
                                <div style="background: linear-gradient(135deg, rgba(11, 35, 74, 0.05), rgba(226, 34, 19, 0.05)); 
                                            padding: 15px; 
                                            border-radius: 8px; 
                                            margin: 20px 0;
                                            border-left: 4px solid #E22213;">
                                    <p style="color: #0B234A; margin: 0; font-weight: 600; text-align: center;">
                                        Submission Deadline: <span style="color: #E22213;">2 days from now</span>
                                    </p>
                                </div>
                                
                                <!-- Tips -->
                                <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 25px 0;">
                                    <h3 style="color: #0B234A; margin-top: 0; margin-bottom: 15px; font-size: 16px;">💡 Quick Tips</h3>
                                    <ul style="color: #666; margin: 0; padding-left: 20px; line-height: 1.6;">
                                        <li>Ensure good lighting and clear audio</li>
                                        <li>Structure your thoughts before recording</li>
                                        <li>Keep it professional but authentic</li>
                                        <li>Practice once before final recording</li>
                                    </ul>
                                </div>
                                
                                <!-- Signature -->
                                <p style="color: #333; font-weight: 600; margin-top: 30px;">
                                    Best regards,<br>
                                    <span style="color: #0B234A; font-weight: 700;">Hiring Team</span><br>
                                    <span style="color: #666; font-size: 14px;">${companyName}</span>
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
  `,

  shortlisted: (name, resumeLink, companyName = "Our Company") => `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="x-apple-disable-message-reformatting">
        <title>You've Been Shortlisted!</title>
        <style>
            @media only screen and (max-width: 600px) {
                .container { width: 100% !important; }
                .content { padding: 20px !important; }
            }
        </style>
    </head>
    <body style="margin: 0; padding: 20px; background-color: #f5f7fa; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #0B234A 0%, #2a4c8a 100%); border-radius: 12px;">
            <tr>
                <td style="padding: 3px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background: white; border-radius: 10px; box-shadow: 0 8px 25px rgba(11, 35, 74, 0.15);">
                        <tr>
                            <td style="padding: 40px;">
                                <!-- Header -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                                    <tr>
                                        <td align="center">
                                            <div style="background: linear-gradient(135deg, #0B234A, #2a4c8a); color: white; padding: 30px; border-radius: 10px;">
                                                <h1 style="margin: 0; font-size: 28px; font-weight: 600; letter-spacing: 1px;">🎊 YOU'VE BEEN SHORTLISTED!</h1>
                                                <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">
                                                    Outstanding Achievement at ${companyName}
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Greeting -->
                                <p style="color: #555; line-height: 1.6; font-size: 16px; margin-bottom: 20px;">
                                    Dear <strong style="color: #0B234A;">${name}</strong>,
                                </p>
                                
                                <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
                                    We are delighted to inform you that your application has been shortlisted for the next round at <strong style="color: #0B234A;">${companyName}</strong>!
                                </p>
                                
                                <div style="background: linear-gradient(135deg, rgba(234, 142, 10, 0.1), rgba(226, 34, 19, 0.05)); 
                                            padding: 20px; 
                                            border-radius: 8px; 
                                            margin: 25px 0;
                                            border: 2px dashed #EA8E0A;">
                                    <p style="color: #0B234A; margin: 0; text-align: center; font-size: 18px; font-weight: 600;">
                                        Your profile stood out among numerous applications
                                    </p>
                                </div>
                                
                                <!-- CTA Button -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0; text-align: center;">
                                    <tr>
                                        <td>
                                            <a href="${resumeLink}" 
                                               style="background: linear-gradient(135deg, #0B234A, #2a4c8a); 
                                                      color: white; 
                                                      padding: 14px 30px; 
                                                      text-decoration: none; 
                                                      border-radius: 8px; 
                                                      font-weight: 600; 
                                                      display: inline-block; 
                                                      box-shadow: 0 4px 15px rgba(11, 35, 74, 0.3);
                                                      font-size: 16px;">
                                                📄 REVIEW YOUR APPLICATION
                                            </a>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Next Steps -->
                                <div style="background: #f0f7ff; padding: 20px; border-radius: 8px; margin: 25px 0;">
                                    <h3 style="color: #0B234A; margin-top: 0; margin-bottom: 15px; font-size: 18px;">📋 WHAT'S NEXT?</h3>
                                    <ul style="color: #555; margin: 0; padding-left: 20px; line-height: 1.6;">
                                        <li>We'll contact you within <strong style="color: #E22213;">3-5 business days</strong></li>
                                        <li>Prepare for the upcoming interview round</li>
                                        <li>Keep your documents ready for verification</li>
                                        <li>Research about ${companyName} and our values</li>
                                    </ul>
                                </div>
                                
                                <!-- Encouragement -->
                                <div style="text-align: center; margin: 30px 0;">
                                    <div style="background: linear-gradient(135deg, rgba(234, 142, 10, 0.1), rgba(226, 34, 19, 0.05)); 
                                                color: #0B234A; 
                                                padding: 20px; 
                                                border-radius: 8px; 
                                                display: inline-block;">
                                        <p style="margin: 0; font-size: 16px; font-weight: 600;">
                                            Keep up the excellent work!
                                        </p>
                                    </div>
                                </div>
                                
                                <!-- Signature -->
                                <p style="color: #333; font-weight: 600; margin-top: 30px;">
                                    Best regards,<br>
                                    <span style="color: #0B234A; font-weight: 700;">HR Team</span><br>
                                    <span style="color: #666; font-size: 14px;">${companyName}</span>
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
  `,

  rejection: (name, stage, companyName = "Our Company") => `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="x-apple-disable-message-reformatting">
        <title>Application Update</title>
        <style>
            @media only screen and (max-width: 600px) {
                .container { width: 100% !important; }
                .content { padding: 20px !important; }
            }
        </style>
    </head>
    <body style="margin: 0; padding: 20px; background-color: #f5f7fa; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #666 0%, #888 100%); border-radius: 12px;">
            <tr>
                <td style="padding: 3px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background: white; border-radius: 10px; box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);">
                        <tr>
                            <td style="padding: 40px;">
                                <!-- Header -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                                    <tr>
                                        <td align="center">
                                            <div style="background: linear-gradient(135deg, #666, #888); color: white; padding: 20px; border-radius: 10px;">
                                                <h1 style="margin: 0; font-size: 24px; font-weight: 600; letter-spacing: 0.5px;">APPLICATION UPDATE</h1>
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Greeting -->
                                <p style="color: #555; line-height: 1.6; font-size: 16px; margin-bottom: 20px;">
                                    Dear <strong style="color: #0B234A;">${name}</strong>,
                                </p>
                                
                                <p style="color: #666; line-height: 1.6; margin-bottom: 15px;">
                                    Thank you for your interest in <strong style="color: #0B234A;">${companyName}</strong> and for taking the time to participate in our 
                                    <strong style="color: #EA8E0A;">${stage}</strong> process.
                                </p>
                                
                                <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
                                    After careful consideration, we regret to inform you that we will not be moving forward with your application at this time.
                                </p>
                                
                                <!-- Appreciation -->
                                <div style="background: linear-gradient(135deg, rgba(11, 35, 74, 0.05), rgba(226, 34, 19, 0.03)); 
                                            padding: 20px; 
                                            border-radius: 8px; 
                                            border-left: 4px solid #0B234A; 
                                            margin: 25px 0;">
                                    <p style="color: #666; margin: 0; text-align: center; font-style: italic; line-height: 1.6;">
                                        We sincerely appreciate the time and effort you invested in your application. 
                                        The decision was difficult due to the strong pool of candidates.
                                    </p>
                                </div>
                                
                                <p style="color: #666; line-height: 1.6; margin-bottom: 25px;">
                                    We encourage you to apply for future positions at ${companyName} that match your skills and experience.
                                </p>
                                
                                <!-- Encouragement -->
                                <div style="text-align: center; margin: 30px 0;">
                                    <div style="background: #f8f9ff; padding: 15px; border-radius: 8px; display: inline-block;">
                                        <p style="color: #0B234A; margin: 0; font-weight: 600; font-size: 16px;">
                                            Continue your professional journey with us!
                                        </p>
                                    </div>
                                </div>
                                
                                <!-- Keep in Touch -->
                                <div style="background: #fffaf0; padding: 20px; border-radius: 8px; margin: 25px 0; border: 1px solid #EA8E0A;">
                                    <h3 style="color: #EA8E0A; margin-top: 0; margin-bottom: 10px; font-size: 16px;">Keep in Touch</h3>
                                    <p style="color: #666; margin: 0; line-height: 1.6; font-size: 14px;">
                                        We'll keep your profile in our database for future opportunities. 
                                        Follow our careers page for new openings.
                                    </p>
                                </div>
                                
                                <!-- Signature -->
                                <p style="color: #333; font-weight: 600; margin-top: 30px;">
                                    Best regards,<br>
                                    <span style="color: #0B234A; font-weight: 700;">HR Team</span><br>
                                    <span style="color: #666; font-size: 14px;">${companyName}</span>
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
  `,

  technicalInterview: (name, scheduleLink, companyName = "Our Company") => `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="x-apple-disable-message-reformatting">
        <title>Technical Interview Invitation</title>
        <style>
            @media only screen and (max-width: 600px) {
                .container { width: 100% !important; }
                .content { padding: 20px !important; }
                .btn { display: block !important; width: 100% !important; }
            }
        </style>
    </head>
    <body style="margin: 0; padding: 20px; background-color: #f5f7fa; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #0B234A 0%, #2a4c8a 100%); border-radius: 12px;">
            <tr>
                <td style="padding: 3px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background: white; border-radius: 10px; box-shadow: 0 8px 25px rgba(11, 35, 74, 0.15);">
                        <tr>
                            <td style="padding: 40px;">
                                <!-- Header -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                                    <tr>
                                        <td align="center">
                                            <div style="background: linear-gradient(135deg, #0B234A, #2a4c8a); color: white; padding: 25px; border-radius: 10px;">
                                                <h1 style="margin: 0; font-size: 28px; font-weight: 600;">TECHNICAL INTERVIEW</h1>
                                                <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">
                                                    You've passed the screening round! 
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Greeting -->
                                <p style="color: #555; line-height: 1.6; font-size: 16px; margin-bottom: 20px;">
                                    Dear <strong style="color: #0B234A;">${name}</strong>,
                                </p>
                                
                                <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
                                    Congratulations on passing the screening round at <strong style="color: #0B234A;">${companyName}</strong>! 
                                    We're impressed with your profile and would like to learn more about your technical skills.
                                </p>
                                
                                <p style="color: #666; line-height: 1.6; margin-bottom: 25px;">
                                    We'd like to invite you for a technical interview with our engineering team:
                                </p>
                                
                                <!-- CTA Button -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0; text-align: center;">
                                    <tr>
                                        <td>
                                            <a href="${scheduleLink}" 
                                               style="background: linear-gradient(135deg, #EA8E0A, #f0a32c); 
                                                      color: white; 
                                                      padding: 15px 35px; 
                                                      text-decoration: none; 
                                                      border-radius: 8px; 
                                                      font-weight: 600; 
                                                      display: inline-block; 
                                                      box-shadow: 0 4px 15px rgba(234, 142, 10, 0.3);
                                                      font-size: 16px;">
                                                SCHEDULE INTERVIEW
                                            </a>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Preparation Tips -->
                                <div style="background: #f0f7ff; padding: 20px; border-radius: 8px; margin: 25px 0;">
                                    <h3 style="color: #0B234A; margin-top: 0; margin-bottom: 15px; font-size: 18px;">💡 PREPARATION TIPS</h3>
                                    <ul style="color: #555; margin: 0; padding-left: 20px; line-height: 1.6;">
                                        <li><strong style="color: #E22213;">Review</strong> your technical skills and recent projects</li>
                                        <li><strong style="color: #E22213;">Prepare</strong> for problem-solving scenarios</li>
                                        <li><strong style="color: #E22213;">Have</strong> your coding environment ready</li>
                                        <li><strong style="color: #E22213;">Research</strong> our tech stack and products</li>
                                        <li><strong style="color: #E22213;">Prepare</strong> questions about our engineering culture</li>
                                    </ul>
                                </div>
                                
                                <!-- Interview Details -->
                                <div style="background: linear-gradient(135deg, rgba(234, 142, 10, 0.1), rgba(226, 34, 19, 0.05)); 
                                            padding: 20px; 
                                            border-radius: 8px; 
                                            margin: 25px 0;
                                            border: 1px solid #EA8E0A;">
                                    <h3 style="color: #EA8E0A; margin-top: 0; margin-bottom: 10px; font-size: 16px;">INTERVIEW DETAILS</h3>
                                    <p style="color: #666; margin: 0; line-height: 1.6; font-size: 14px;">
                                        • Duration: 60-90 minutes<br>
                                        • Format: Live coding + technical discussion<br>
                                        • Tools: You may use your preferred IDE<br>
                                        • Focus: Problem-solving and technical depth
                                    </p>
                                </div>
                                
                                <!-- Signature -->
                                <p style="color: #333; font-weight: 600; margin-top: 30px;">
                                    Best regards,<br>
                                    <span style="color: #0B234A; font-weight: 700;">Technical Hiring Team</span><br>
                                    <span style="color: #666; font-size: 14px;">${companyName}</span>
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
  `,

  hrInterview: (name, scheduleLink, companyName = "Our Company") => `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="x-apple-disable-message-reformatting">
        <title>HR Interview Invitation</title>
        <style>
            @media only screen and (max-width: 600px) {
                .container { width: 100% !important; }
                .content { padding: 20px !important; }
                .btn { display: block !important; width: 100% !important; }
            }
        </style>
    </head>
    <body style="margin: 0; padding: 20px; background-color: #f5f7fa; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #EA8E0A 0%, #f0a32c 100%); border-radius: 12px;">
            <tr>
                <td style="padding: 3px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background: white; border-radius: 10px; box-shadow: 0 8px 25px rgba(234, 142, 10, 0.15);">
                        <tr>
                            <td style="padding: 40px;">
                                <!-- Header -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                                    <tr>
                                        <td align="center">
                                            <div style="background: linear-gradient(135deg, #EA8E0A, #f0a32c); color: white; padding: 25px; border-radius: 10px;">
                                                <h1 style="margin: 0; font-size: 28px; font-weight: 600;">HR INTERVIEW</h1>
                                                <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">
                                                    Final Round Discussion
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Greeting -->
                                <p style="color: #555; line-height: 1.6; font-size: 16px; margin-bottom: 20px;">
                                    Dear <strong style="color: #0B234A;">${name}</strong>,
                                </p>
                                
                                <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
                                    Congratulations on passing the technical round at <strong style="color: #0B234A;">${companyName}</strong>! 
                                    We're excited to learn more about you and discuss your potential fit within our team.
                                </p>
                                
                                <p style="color: #666; line-height: 1.6; margin-bottom: 25px;">
                                    Let's schedule your HR interview to discuss your aspirations and our company culture:
                                </p>
                                
                                <!-- CTA Button -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0; text-align: center;">
                                    <tr>
                                        <td>
                                            <a href="${scheduleLink}" 
                                               style="background: linear-gradient(135deg, #0B234A, #2a4c8a); 
                                                      color: white; 
                                                      padding: 15px 35px; 
                                                      text-decoration: none; 
                                                      border-radius: 8px; 
                                                      font-weight: 600; 
                                                      display: inline-block; 
                                                      box-shadow: 0 4px 15px rgba(11, 35, 74, 0.3);
                                                      font-size: 16px;">
                                                📋 SCHEDULE HR INTERVIEW
                                            </a>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Discussion Topics -->
                                <div style="background: #fff8f0; padding: 20px; border-radius: 8px; margin: 25px 0;">
                                    <h3 style="color: #EA8E0A; margin-top: 0; margin-bottom: 15px; font-size: 18px;">💼 DISCUSSION TOPICS</h3>
                                    <ul style="color: #555; margin: 0; padding-left: 20px; line-height: 1.6;">
                                        <li><strong style="color: #0B234A;">Career goals</strong> and long-term aspirations</li>
                                        <li><strong style="color: #0B234A;">Company culture</strong> and values alignment</li>
                                        <li><strong style="color: #0B234A;">Teamwork</strong> and collaboration experience</li>
                                        <li><strong style="color: #0B234A;">Compensation</strong> expectations and benefits</li>
                                        <li><strong style="color: #0B234A;">Growth opportunities</strong> at ${companyName}</li>
                                    </ul>
                                </div>
                                
                                <!-- What to Expect -->
                                <div style="background: linear-gradient(135deg, rgba(11, 35, 74, 0.05), rgba(226, 34, 19, 0.03)); 
                                            padding: 20px; 
                                            border-radius: 8px; 
                                            margin: 25px 0;
                                            border: 1px solid #0B234A;">
                                    <h3 style="color: #0B234A; margin-top: 0; margin-bottom: 10px; font-size: 16px;">WHAT TO EXPECT</h3>
                                    <p style="color: #666; margin: 0; line-height: 1.6; font-size: 14px;">
                                        • Duration: 45-60 minutes<br>
                                        • Format: Casual conversation about fit and aspirations<br>
                                        • Participants: HR Manager + Potential Team Lead<br>
                                        • Goal: Mutual understanding and alignment
                                    </p>
                                </div>
                                
                                <!-- Preparation -->
                                <div style="background: #f0f7ff; padding: 20px; border-radius: 8px; margin: 25px 0;">
                                    <h3 style="color: #0B234A; margin-top: 0; margin-bottom: 10px; font-size: 16px;">PREPARATION TIPS</h3>
                                    <p style="color: #666; margin: 0; line-height: 1.6; font-size: 14px;">
                                        Think about your career journey, what motivates you, and why you're interested in joining ${companyName}. 
                                        Be ready to discuss your strengths and areas for growth.
                                    </p>
                                </div>
                                
                                <!-- Signature -->
                                <p style="color: #333; font-weight: 600; margin-top: 30px;">
                                    Best regards,<br>
                                    <span style="color: #0B234A; font-weight: 700;">HR Team</span><br>
                                    <span style="color: #666; font-size: 14px;">${companyName}</span>
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
  `,

  offerLetter: (name, position, salary, startDate, companyName = "Our Company") => `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="x-apple-disable-message-reformatting">
        <title>Official Job Offer</title>
        <style>
            @media only screen and (max-width: 600px) {
                .container { width: 100% !important; }
                .content { padding: 20px !important; }
                .offer-details td { display: block !important; width: 100% !important; }
            }
        </style>
    </head>
    <body style="margin: 0; padding: 20px; background-color: #f5f7fa; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #0B234A 0%, #EA8E0A 100%); border-radius: 12px;">
            <tr>
                <td style="padding: 3px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background: white; border-radius: 10px; box-shadow: 0 8px 25px rgba(11, 35, 74, 0.2);">
                        <tr>
                            <td style="padding: 40px;">
                                <!-- Header -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                                    <tr>
                                        <td align="center">
                                            <div style="background: linear-gradient(135deg, #0B234A, #EA8E0A); color: white; padding: 30px; border-radius: 10px;">
                                                <h1 style="margin: 0; font-size: 32px; font-weight: 700; letter-spacing: 1px;">🎉 CONGRATULATIONS!</h1>
                                                <p style="margin: 10px 0 0 0; font-size: 18px; opacity: 0.95;">
                                                    Official Job Offer from ${companyName}
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Greeting -->
                                <p style="color: #555; line-height: 1.6; font-size: 18px; margin-bottom: 20px;">
                                    Dear <strong style="color: #0B234A; font-size: 20px;">${name}</strong>,
                                </p>
                                
                                <p style="color: #666; line-height: 1.6; font-size: 16px; margin-bottom: 20px;">
                                    We are absolutely thrilled to offer you the following position at <strong style="color: #0B234A;">${companyName}</strong>:
                                </p>
                                
                                <!-- Position -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin: 25px 0; text-align: center;">
                                    <tr>
                                        <td>
                                            <div style="background: linear-gradient(135deg, rgba(11, 35, 74, 0.1), rgba(234, 142, 10, 0.1)); 
                                                        color: #0B234A; 
                                                        padding: 20px; 
                                                        border-radius: 10px; 
                                                        display: inline-block;
                                                        border: 2px solid #EA8E0A;">
                                                <h2 style="margin: 0; font-size: 24px; font-weight: 700;">${position}</h2>
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Offer Details -->
                                <div style="background: #f8fff0; padding: 25px; border-radius: 8px; margin: 25px 0; border: 2px solid #0B234A;">
                                    <h3 style="color: #0B234A; margin-top: 0; margin-bottom: 20px; border-bottom: 2px solid #EA8E0A; padding-bottom: 10px; font-size: 20px;">
                                        📋 OFFER DETAILS
                                    </h3>
                                    <table width="100%" cellpadding="0" cellspacing="0" class="offer-details" style="color: #333; font-size: 16px;">
                                        <tr>
                                            <td style="padding: 12px 0; font-weight: 600; width: 40%; color: #0B234A;">ANNUAL SALARY:</td>
                                            <td style="padding: 12px 0; font-weight: 700; color: #E22213;">${salary}</td>
                                        </tr>
                                        <tr>
                                            <td style="padding: 12px 0; font-weight: 600; color: #0B234A;">START DATE:</td>
                                            <td style="padding: 12px 0; font-weight: 700; color: #0B234A;">${startDate}</td>
                                        </tr>
                                        <tr>
                                            <td style="padding: 12px 0; font-weight: 600; color: #0B234A;">LOCATION:</td>
                                            <td style="padding: 12px 0; font-weight: 700; color: #0B234A;">As per company policy</td>
                                        </tr>
                                        <tr>
                                            <td style="padding: 12px 0; font-weight: 600; color: #0B234A;">DEPARTMENT:</td>
                                            <td style="padding: 12px 0; font-weight: 700; color: #0B234A;">To be discussed</td>
                                        </tr>
                                    </table>
                                </div>
                                
                                <!-- Important Notice -->
                                <div style="background: linear-gradient(135deg, rgba(226, 34, 19, 0.1), rgba(234, 142, 10, 0.1)); 
                                            padding: 20px; 
                                            border-radius: 8px; 
                                            border: 2px solid #E22213; 
                                            margin: 25px 0;">
                                    <p style="color: #0B234A; font-weight: 700; text-align: center; margin: 0; font-size: 16px;">
                                        IMPORTANT: Please respond to this offer within <strong style="color: #E22213;">7 business days</strong>
                                    </p>
                                </div>
                                
                                <!-- Next Steps -->
                                <div style="background: #f0f7ff; padding: 20px; border-radius: 8px; margin: 25px 0;">
                                    <h3 style="color: #0B234A; margin-top: 0; margin-bottom: 15px; font-size: 18px;">NEXT STEPS</h3>
                                    <ol style="color: #555; margin: 0; padding-left: 20px; line-height: 1.6;">
                                        <li>Review the offer details carefully</li>
                                        <li>Check your email for official documents</li>
                                        <li>Complete any pending formalities</li>
                                        <li>Confirm your acceptance within 7 days</li>
                                        <li>Prepare for your onboarding process</li>
                                    </ol>
                                </div>
                                
                                <!-- Welcome Banner -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0; text-align: center;">
                                    <tr>
                                        <td>
                                            <div style="background: linear-gradient(135deg, #0B234A, #EA8E0A); 
                                                        color: white; 
                                                        padding: 25px; 
                                                        border-radius: 25px; 
                                                        display: inline-block;">
                                                <p style="margin: 0; font-size: 22px; font-weight: 700; letter-spacing: 0.5px;">
                                                    WELCOME TO THE ${companyName.toUpperCase()} TEAM!
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Signature -->
                                <p style="color: #333; font-weight: 600; margin-top: 30px; font-size: 16px;">
                                    Warmest regards,<br>
                                    <span style="color: #0B234A; font-weight: 700;">HR & Leadership Team</span><br>
                                    <span style="color: #666; font-size: 14px;">${companyName}</span>
                                </p>
                                
                                <!-- Confidential -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee;">
                                    <tr>
                                        <td align="center">
                                            <p style="color: #888; font-size: 12px; margin: 0; font-style: italic;">
                                                CONFIDENTIAL: This offer letter contains sensitive information. 
                                                Please keep it confidential.
                                            </p>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
  `
};

export const otpEmailTemplate = (otp, name, companyName = "Our Company") => {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="x-apple-disable-message-reformatting">
        <title>OTP Verification</title>
        <style>
            @media only screen and (max-width: 600px) {
                .container { width: 100% !important; }
                .content { padding: 20px !important; }
                .otp-code { font-size: 28px !important; }
            }
        </style>
    </head>
    <body style="margin: 0; padding: 20px; background-color: #f5f7fa; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #0B234A 0%, #2a4c8a 100%); border-radius: 12px;">
            <tr>
                <td style="padding: 3px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background: white; border-radius: 10px; box-shadow: 0 8px 25px rgba(11, 35, 74, 0.1);">
                        <tr>
                            <td style="padding: 40px;">
                                <!-- Header -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                                    <tr>
                                        <td align="center">
                                            <div style="background: linear-gradient(135deg, #0B234A, #2a4c8a); color: white; padding: 25px; border-radius: 10px;">
                                                <h1 style="margin: 0; font-size: 24px; font-weight: 600; letter-spacing: 1px;">OTP VERIFICATION</h1>
                                                <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">${companyName}</p>
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Greeting -->
                                <p style="color: #555; line-height: 1.6; font-size: 16px; margin-bottom: 20px;">
                                    Hello <strong style="color: #0B234A;">${name}</strong>,
                                </p>
                                
                                <p style="color: #666; line-height: 1.6; margin-bottom: 25px;">
                                    Your One-Time Password (OTP) for verification is:
                                </p>
                                
                                <!-- OTP Code -->
                                <div style="background: linear-gradient(135deg, rgba(234, 142, 10, 0.1), rgba(226, 34, 19, 0.05)); 
                                            padding: 25px; 
                                            border-radius: 8px; 
                                            margin: 25px 0;
                                            border: 2px dashed #EA8E0A;
                                            text-align: center;">
                                    <div style="font-size: 32px; font-weight: 700; color: #E22213; letter-spacing: 5px; margin: 10px 0;">
                                        ${otp}
                                    </div>
                                    <p style="color: #666; margin: 15px 0 0 0; font-size: 14px;">
                                        Valid for 10 minutes
                                    </p>
                                </div>
                                
                                <!-- Instructions -->
                                <div style="background: #f0f7ff; padding: 20px; border-radius: 8px; margin: 25px 0;">
                                    <h3 style="color: #0B234A; margin-top: 0; margin-bottom: 10px; font-size: 16px;">📌 IMPORTANT</h3>
                                    <ul style="color: #666; margin: 0; padding-left: 20px; line-height: 1.6; font-size: 14px;">
                                        <li>Do not share this OTP with anyone</li>
                                        <li>${companyName} will never ask for your OTP</li>
                                        <li>If you didn't request this, please ignore this email</li>
                                        <li>Contact support if you need assistance</li>
                                    </ul>
                                </div>
                                
                                <!-- Warning -->
                                <div style="background: linear-gradient(135deg, rgba(226, 34, 19, 0.05), rgba(226, 34, 19, 0.02)); 
                                            padding: 15px; 
                                            border-radius: 8px; 
                                            margin: 20px 0;
                                            border-left: 4px solid #E22213;">
                                    <p style="color: #666; margin: 0; font-size: 14px; text-align: center;">
                                        <strong style="color: #E22213;">Security Alert:</strong> Never share your OTP with anyone
                                    </p>
                                </div>
                                
                                <!-- Footer -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
                                    <tr>
                                        <td align="center">
                                            <p style="color: #888; font-size: 12px; margin: 0;">
                                                Need help? Contact 
                                                <a href="mailto:support@${companyName.toLowerCase().replace(/\s+/g, '')}.com" 
                                                   style="color: #0B234A; text-decoration: none; font-weight: 600;">
                                                   support@${companyName.toLowerCase().replace(/\s+/g, '')}.com
                                                </a>
                                            </p>
                                        </td>
                                    </tr>
                                </table>
                                
                                <p style="color: #333; font-weight: 600; margin-top: 20px; font-size: 14px;">
                                    Best regards,<br>
                                    <span style="color: #0B234A; font-weight: 700;">Security Team</span><br>
                                    <span style="color: #666; font-size: 13px;">${companyName}</span>
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `;
};

export const adminNotificationTemplate = (formData, companyName = "Our Company") => {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="x-apple-disable-message-reformatting">
        <title>New Demo Request - Admin Notification</title>
        <style>
            @media only screen and (max-width: 600px) {
                .container { width: 100% !important; }
                .content { padding: 20px !important; }
                .info-table td { display: block !important; width: 100% !important; }
            }
        </style>
    </head>
    <body style="margin: 0; padding: 20px; background-color: #f5f7fa; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 700px; margin: 0 auto; background: linear-gradient(135deg, #E22213 0%, #ea3c2f 100%); border-radius: 12px;">
            <tr>
                <td style="padding: 3px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background: white; border-radius: 10px; box-shadow: 0 8px 25px rgba(226, 34, 19, 0.15);">
                        <tr>
                            <td style="padding: 40px;">
                                <!-- Header -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                                    <tr>
                                        <td align="center">
                                            <div style="background: linear-gradient(135deg, #E22213, #ea3c2f); color: white; padding: 25px; border-radius: 10px;">
                                                <h1 style="margin: 0; font-size: 28px; font-weight: 600; letter-spacing: 0.5px;">NEW DEMO REQUEST</h1>
                                                <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">${companyName} - Admin Notification</p>
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Alert -->
                                <div style="background: linear-gradient(135deg, rgba(234, 142, 10, 0.1), rgba(226, 34, 19, 0.05)); 
                                            padding: 15px; 
                                            border-radius: 8px; 
                                            margin: 0 0 30px 0;
                                            border-left: 4px solid #EA8E0A;">
                                    <p style="color: #0B234A; margin: 0; font-weight: 600; text-align: center;">
                                        Immediate Attention Required
                                    </p>
                                </div>
                                
                                <!-- Request Details -->
                                <h2 style="color: #0B234A; margin-top: 0; margin-bottom: 20px; font-size: 20px; border-bottom: 2px solid #EA8E0A; padding-bottom: 10px;">
                                    Request Details
                                </h2>
                                
                                <table class="info-table" style="width: 100%; border-collapse: collapse; margin: 20px 0; color: #333;">
                                    <tr>
                                        <td style="padding: 12px; border-bottom: 1px solid #eee; font-weight: 600; width: 35%; color: #0B234A;">Name:</td>
                                        <td style="padding: 12px; border-bottom: 1px solid #eee; font-weight: 600; color: #E22213;">${formData.name}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px; border-bottom: 1px solid #eee; font-weight: 600; color: #0B234A;">Email:</td>
                                        <td style="padding: 12px; border-bottom: 1px solid #eee;">
                                            <a href="mailto:${formData.email}" style="color: #0B234A; text-decoration: none; font-weight: 600;">
                                                ${formData.email}
                                            </a>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px; border-bottom: 1px solid #eee; font-weight: 600; color: #0B234A;">Phone:</td>
                                        <td style="padding: 12px; border-bottom: 1px solid #eee; font-weight: 600;">${formData.phoneNumber}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px; border-bottom: 1px solid #eee; font-weight: 600; color: #0B234A;">School:</td>
                                        <td style="padding: 12px; border-bottom: 1px solid #eee;">${formData.schoolName}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px; border-bottom: 1px solid #eee; font-weight: 600; color: #0B234A;">City:</td>
                                        <td style="padding: 12px; border-bottom: 1px solid #eee;">${formData.city}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px; border-bottom: 1px solid #eee; font-weight: 600; color: #0B234A;">Designation:</td>
                                        <td style="padding: 12px; border-bottom: 1px solid #eee;">${formData.designation}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px; border-bottom: 1px solid #eee; font-weight: 600; color: #0B234A;">Interest:</td>
                                        <td style="padding: 12px; border-bottom: 1px solid #eee; font-weight: 600; color: #EA8E0A;">
                                            ${formData.scheduleCallFor}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px; border-bottom: 1px solid #eee; font-weight: 600; color: #0B234A;">Status:</td>
                                        <td style="padding: 12px; border-bottom: 1px solid #eee;">
                                            <span style="color: #E22213; font-weight: 700; background: rgba(226, 34, 19, 0.1); padding: 4px 12px; border-radius: 4px;">
                                                PENDING
                                            </span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px; font-weight: 600; color: #0B234A;">Submitted:</td>
                                        <td style="padding: 12px; color: #666;">
                                            ${new Date().toLocaleDateString('en-US', { 
                                                weekday: 'long', 
                                                year: 'numeric', 
                                                month: 'long', 
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Message -->
                                ${formData.message ? `
                                <div style="background: #f0f7ff; padding: 20px; border-radius: 8px; margin: 25px 0;">
                                    <h3 style="color: #0B234A; margin-top: 0; margin-bottom: 10px; font-size: 14px;">CUSTOMER MESSAGE</h3>
                                    <p style="color: #666; margin: 0; line-height: 1.6; font-style: italic;">
                                        "${formData.message}"
                                    </p>
                                </div>
                                ` : ''}
                                
                                <!-- Action Required -->
                                <div style="background: linear-gradient(135deg, rgba(226, 34, 19, 0.1), rgba(234, 142, 10, 0.1)); 
                                            padding: 20px; 
                                            border-radius: 8px; 
                                            margin: 30px 0;
                                            border: 2px solid #E22213;">
                                    <h3 style="color: #E22213; margin-top: 0; margin-bottom: 15px; font-size: 18px;">ACTION REQUIRED</h3>
                                    <p style="color: #0B234A; margin: 0; line-height: 1.6; font-weight: 600;">
                                        Please log in to the admin dashboard to review and take action on this request.
                                    </p>
                                </div>
                                
                                <!-- Quick Action -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0; text-align: center;">
                                    <tr>
                                        <td>
                                            <div style="display: inline-block; background: linear-gradient(135deg, #0B234A, #2a4c8a); 
                                                        padding: 15px 30px; 
                                                        border-radius: 8px;">
                                                <a href="#" 
                                                   style="color: white; 
                                                          text-decoration: none; 
                                                          font-weight: 600; 
                                                          font-size: 16px;">
                                                    GO TO ADMIN DASHBOARD
                                                </a>
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Priority -->
                                <div style="text-align: center; margin: 20px 0;">
                                    <div style="display: inline-block; background: #fff5f5; color: #E22213; padding: 10px 20px; border-radius: 20px;">
                                        <p style="margin: 0; font-weight: 600; font-size: 14px;">
                                            HIGH PRIORITY - RESPOND WITHIN 24 HOURS
                                        </p>
                                    </div>
                                </div>
                                
                                <!-- Signature -->
                                <p style="color: #333; font-weight: 600; margin-top: 30px;">
                                    Best regards,<br>
                                    <span style="color: #0B234A; font-weight: 700;">System Notification</span><br>
                                    <span style="color: #666; font-size: 14px;">${companyName} Automation</span>
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `;
};

export const dailyReminderTemplate = (pendingRequests, companyName = "Our Company") => {
    const requestCount = pendingRequests.length;
    const requestsHTML = pendingRequests.map(request => `
        <tr>
            <td style="padding: 12px; border-bottom: 1px solid #eee; color: #333;">${request.name}</td>
            <td style="padding: 12px; border-bottom: 1px solid #eee;">
                <a href="mailto:${request.email}" style="color: #0B234A; text-decoration: none;">${request.email}</a>
            </td>
            <td style="padding: 12px; border-bottom: 1px solid #eee; color: #333;">${request.phoneNumber}</td>
            <td style="padding: 12px; border-bottom: 1px solid #eee; color: #333;">${request.schoolName}</td>
            <td style="padding: 12px; border-bottom: 1px solid #eee; color: #666;">
                ${new Date(request.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </td>
        </tr>
    `).join('');

    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="x-apple-disable-message-reformatting">
        <title>Daily Reminder - Pending Requests</title>
        <style>
            @media only screen and (max-width: 600px) {
                .container { width: 100% !important; }
                .content { padding: 20px !important; }
                .pending-table th, .pending-table td { padding: 8px !important; font-size: 14px !important; }
                .count { font-size: 24px !important; }
            }
        </style>
    </head>
    <body style="margin: 0; padding: 20px; background-color: #f5f7fa; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 700px; margin: 0 auto; background: linear-gradient(135deg, #EA8E0A 0%, #f0a32c 100%); border-radius: 12px;">
            <tr>
                <td style="padding: 3px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background: white; border-radius: 10px; box-shadow: 0 8px 25px rgba(234, 142, 10, 0.15);">
                        <tr>
                            <td style="padding: 40px;">
                                <!-- Header -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                                    <tr>
                                        <td align="center">
                                            <div style="background: linear-gradient(135deg, #EA8E0A, #f0a32c); color: white; padding: 30px; border-radius: 10px;">
                                                <h1 style="margin: 0; font-size: 28px; font-weight: 600; letter-spacing: 0.5px;">
                                                    DAILY REMINDER
                                                </h1>
                                                <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">
                                                    Pending Demo Requests - ${companyName}
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Count Banner -->
                                <div style="text-align: center; margin: 0 0 30px 0;">
                                    <div style="display: inline-block; background: linear-gradient(135deg, rgba(11, 35, 74, 0.1), rgba(226, 34, 19, 0.05)); 
                                                padding: 20px 40px; 
                                                border-radius: 10px;
                                                border: 2px solid #0B234A;">
                                        <p style="margin: 0; font-size: 16px; color: #666;">
                                            You have
                                            <span style="color: #E22213; font-size: 36px; font-weight: 700; margin: 0 10px;" class="count">
                                                ${requestCount}
                                            </span>
                                            pending demo requests
                                        </p>
                                    </div>
                                </div>
                                
                                <!-- Stats -->
                                <div style="background: #f0f7ff; padding: 20px; border-radius: 8px; margin: 25px 0;">
                                    <h3 style="color: #0B234A; margin-top: 0; margin-bottom: 15px; font-size: 18px;">QUICK STATS</h3>
                                    <table width="100%" cellpadding="0" cellspacing="0" style="color: #333;">
                                        <tr>
                                            <td style="padding: 10px 0; font-weight: 600; color: #0B234A;">Total Pending:</td>
                                            <td style="padding: 10px 0; font-weight: 700; color: #E22213;">${requestCount} requests</td>
                                        </tr>
                                        <tr>
                                            <td style="padding: 10px 0; font-weight: 600; color: #0B234A;">Today's Date:</td>
                                            <td style="padding: 10px 0; font-weight: 700; color: #0B234A;">
                                                ${new Date().toLocaleDateString('en-US', { 
                                                    weekday: 'long', 
                                                    year: 'numeric', 
                                                    month: 'long', 
                                                    day: 'numeric' 
                                                })}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style="padding: 10px 0; font-weight: 600; color: #0B234A;">Response Time:</td>
                                            <td style="padding: 10px 0; font-weight: 700; color: #EA8E0A;">
                                                Target: Within 24 hours
                                            </td>
                                        </tr>
                                    </table>
                                </div>
                                
                                <!-- Pending Requests Table -->
                                <h3 style="color: #0B234A; margin-top: 0; margin-bottom: 20px; font-size: 20px; border-bottom: 2px solid #EA8E0A; padding-bottom: 10px;">
                                    PENDING REQUESTS
                                </h3>
                                
                                ${requestCount > 0 ? `
                                <div style="overflow-x: auto; margin: 25px 0;">
                                    <table class="pending-table" style="width: 100%; border-collapse: collapse; min-width: 600px;">
                                        <thead>
                                            <tr style="background-color: #0B234A; color: white;">
                                                <th style="padding: 15px; text-align: left; font-weight: 600;">Name</th>
                                                <th style="padding: 15px; text-align: left; font-weight: 600;">Email</th>
                                                <th style="padding: 15px; text-align: left; font-weight: 600;">Phone</th>
                                                <th style="padding: 15px; text-align: left; font-weight: 600;">School</th>
                                                <th style="padding: 15px; text-align: left; font-weight: 600;">Submitted On</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            ${requestsHTML}
                                        </tbody>
                                    </table>
                                </div>
                                ` : `
                                <div style="text-align: center; padding: 40px 20px; background: linear-gradient(135deg, rgba(11, 35, 74, 0.05), rgba(234, 142, 10, 0.05)); 
                                            border-radius: 8px; 
                                            margin: 25px 0;">
                                    <p style="margin: 0; color: #0B234A; font-size: 18px; font-weight: 600;">
                                        No pending requests! Great work!
                                    </p>
                                    <p style="margin: 10px 0 0 0; color: #666; font-size: 14px;">
                                        All demo requests have been processed
                                    </p>
                                </div>
                                `}
                                
                                <!-- Action Required -->
                                ${requestCount > 0 ? `
                                <div style="background: linear-gradient(135deg, rgba(226, 34, 19, 0.1), rgba(226, 34, 19, 0.05)); 
                                            padding: 20px; 
                                            border-radius: 8px; 
                                            margin: 30px 0;
                                            border-left: 4px solid #E22213;">
                                    <h3 style="color: #E22213; margin-top: 0; margin-bottom: 10px; font-size: 16px;">🚨 URGENT ACTION REQUIRED</h3>
                                    <p style="color: #0B234A; margin: 0; line-height: 1.6;">
                                        Please log in to the admin dashboard to review and take action on these pending requests 
                                        to ensure timely response and maintain customer satisfaction.
                                    </p>
                                </div>
                                ` : ''}
                                
                                <!-- CTA Button -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0; text-align: center;">
                                    <tr>
                                        <td>
                                            <div style="display: inline-block; background: linear-gradient(135deg, #0B234A, #2a4c8a); 
                                                        padding: 15px 35px; 
                                                        border-radius: 8px;">
                                                <a href="#" 
                                                   style="color: white; 
                                                          text-decoration: none; 
                                                          font-weight: 600; 
                                                          font-size: 16px;">
                                                    ACCESS ADMIN DASHBOARD
                                                </a>
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Priority Legend -->
                                <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; margin: 25px 0; border: 1px solid #eee;">
                                    <p style="color: #666; margin: 0; font-size: 14px; text-align: center;">
                                        <strong style="color: #E22213;">Priority:</strong> 
                                        Respond within 24 hours for optimal conversion rates
                                    </p>
                                </div>
                                
                                <!-- Footer -->
                                <table width="100%" cellpadding="0" cellspacing="0" style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
                                    <tr>
                                        <td>
                                            <p style="color: #888; font-size: 12px; margin: 0; text-align: center;">
                                                This is an automated reminder sent daily at 9:00 AM<br>
                                                To adjust notification settings, visit your admin profile
                                            </p>
                                        </td>
                                    </tr>
                                </table>
                                
                                <!-- Signature -->
                                <p style="color: #333; font-weight: 600; margin-top: 20px;">
                                    Best regards,<br>
                                    <span style="color: #0B234A; font-weight: 700;">${companyName} Automation System</span><br>
                                    <span style="color: #666; font-size: 13px;">Daily Report • Generated Automatically</span>
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `;
};