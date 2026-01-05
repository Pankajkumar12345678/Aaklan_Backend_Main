import { v2 as cloudinary } from "cloudinary";
import careerModel from "../Models/careerModel.js";
import transporter from "../Config/nodeMailer.js";
import { emailTemplates } from "../Config/EmailTempletes.js";
import { generateTopic1 } from "../services/generateTopic.js"; 
import fs from "fs";
import path from "path";

import { generateOfferLetterPDF } from "../Utils/generateOfferLetterPDF.js";
import CloudinaryService from "../services/CloudinaryService.js";

export const getAllApplicants = async (req, res) => {
  
  try {
    
    const applicants = await careerModel.find().sort({ createdAt: -1 });
    
   
    // Return consistent response structure
    res.status(200).json({
      success: true,
      message: "Applicants fetched successfully",
      count: applicants.length,
      data: applicants 
    });

  } catch (error) {
    console.error("Error fetching applicants:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error. Please try again later." 
    });
  }
};

// Add this new function to get single applicant
export const getApplicantById = async (req, res) => {
  try {
    const { id } = req.params;
    const applicant = await careerModel.findById(id);
    
    if (!applicant) {
      return res.status(404).json({ 
        success: false, 
        message: "Applicant not found" 
      });
    }
    
    res.json({ success: true, data: applicant });
  } catch (error) {
    console.error("Error fetching applicant:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Update shortlistApplicant to handle the new fields
export const shortlistApplicant = async (req, res) => {
  try {
    const { id } = req.params;
    const { decision, feedback } = req.body || {};

    if (!decision) {
      return res.status(400).json({ message: "Decision is required" });
    }

    const applicant = await careerModel.findById(id);
    if (!applicant) return res.status(404).json({ message: "Applicant not found" });

    // -------------------- REJECT --------------------
    if (decision === "reject") {
      applicant.status = "resume_rejected";
      applicant.updatedAt = Date.now();
      await applicant.save();

      await transporter.sendMail({
        from: `"Aaklan HR" <${process.env.SENDER_EMAIL}>`,
        to: applicant.email,
        subject: "Update on Your Application",
        html: emailTemplates.rejection(applicant.name, applicant.appliedPosition, feedback),
      });

      return res.json({ 
        success: true,
        message: "Applicant rejected & email sent." 
      });
    }

    // -------------------- SHORTLIST --------------------
    if (decision === "shortlist") {
      applicant.status = "resume_shortlisted";
      applicant.updatedAt = Date.now();
      await applicant.save();
      
      await transporter.sendMail({
        from: `"Aaklan HR" <${process.env.SENDER_EMAIL}>`,
        to: applicant.email,
        subject: "Congratulations! You've been shortlisted",
        html: emailTemplates.shortlisted(
          applicant.name, 
          applicant.appliedPosition, 
          applicant.resumeLink
        ),
      });
      
      return res.json({ 
        success: true,
        message: "Applicant shortlisted successfully." 
      });
    }

    return res.status(400).json({ 
      success: false,
      message: "Invalid decision. Use 'shortlist' or 'reject'." 
    });

  } catch (error) {
    console.error("Error updating applicant:", error);
    return res.status(500).json({ 
      success: false,
      message: "Server error" 
    });
  }
};

// Send topic email only if shortlisted
export const sendTopicEmail = async (req, res) => {
  try {
    const { id } = req.params;

    const applicant = await careerModel.findById(id);
    if (!applicant)
      return res.status(404).json({ message: "Applicant not found" });

    // Only shortlisted users can get topic
    if (applicant.status !== "resume_shortlisted") {
      return res.status(400).json({
        message: "Topic can only be sent to shortlisted applicants.",
      });
    }

    // Generate AI-based topic
    const topic = await generateTopic1(applicant.appliedPosition);

    console.log(topic);

    //  Build dynamic video submission link
    const videoLink = `${process.env.VIDEO_FORM_URL}?email=${encodeURIComponent(
      applicant.email,
    )}&topic=${encodeURIComponent(topic
    )}`;


    //  Send Email
    await transporter.sendMail({
      from: `"Aaklan HR" <${process.env.SENDER_EMAIL}>`,
      to: applicant.email,
      subject: "Screening Round - Submit Your Video",
      html: emailTemplates.screeningTopic(applicant.name, topic, videoLink),
    });

    //  Update status
    applicant.status = "topic_sent";
    applicant.topic = topic;
    await applicant.save();

    return res.json({
      success: true,
      message: "Topic email sent successfully.",
      topic,
    });
  } catch (error) {
    console.error("Error sending topic email:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// Upload function
const uploadToCloud = (file) => {
  return new Promise((resolve, reject) => {
    if (!file || !file.buffer) return reject(new Error("No file buffer found"));

    const uploadStream = cloudinary.uploader.upload_stream(
      { resource_type: "video", folder: "applicant_videos" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );

    uploadStream.end(file.buffer);
  });
};

// Video submission handler
export const submitVideo = async (req, res) => {
  try {
    const { email } = req.body;

    if (!req.file) return res.status(400).json({ message: "No video file uploaded" });

    const applicant = await careerModel.findOne({ email });
    if (!applicant) return res.status(404).json({ message: "Applicant not found" });

    const videoUrl = await uploadToCloud(req.file); // Upload buffer to Cloudinary

    applicant.videoUrl = videoUrl;
    applicant.status = "video_submitted";
    await applicant.save();

    return res.json({
      success: true,
      message: "Video uploaded successfully",
      videoUrl,
    });
  } catch (error) {
    console.error("Cloud upload error:", error);
    return res.status(500).json({ message: "Failed to upload video" });
  }
};

/// Video shortlist or reject
export const videoShortlistController = async (req, res) => {
  try {
    const { id } = req.params;
    const { decision, interviewDate, interviewTime, zoomLink } = req.body;

    // Validate decision
    if (!decision) {
      return res.status(400).json({ message: "Decision is required." });
    }

    // Fetch Applicant
    const applicant = await careerModel.findById(id);
    if (!applicant) {
      return res.status(404).json({ message: "Applicant not found." });
    }

    /* ======================================================
       VIDEO REJECT
    ====================================================== */
    if (decision === "reject") {
      applicant.status = "video_rejected";
      await applicant.save();

      await transporter.sendMail({
        from: `"Aaklan HR" <${process.env.SENDER_EMAIL}>`,
        to: applicant.email,
        subject: "Video Round Result",
        html: `
          <h2>Hello ${applicant.name},</h2>
          <p>Thank you for completing the video round interview.</p>
          <p>We appreciate your effort, but unfortunately, you have not been selected for the next stage.</p>
          <p>We wish you all the best in your future endeavors.</p>
          <br/>
          <p>Regards,<br/>Aaklan HR Team</p>
        `,
      });

      return res.json({ message: "Applicant rejected from video round & email sent." });
    }

    /* ======================================================
       VIDEO SHORTLIST
    ====================================================== */
    if (decision === "shortlist") {
      // Validate interview details
      if (!interviewDate || !interviewTime || !zoomLink) {
        return res.status(400).json({
          message: "Interview date, time, and zoomLink are required for shortlist.",
        });
      }

      // Check if this is a reschedule
      const isReschedule = !!applicant.technicalInterview?.interviewDate;

      // Save interview details to database
      applicant.status = "video_shortlisted";
      applicant.technicalInterview = {
        interviewDate,
        interviewTime, 
        zoomLink
      };
      await applicant.save();

      // Set email content based on reschedule or new schedule
      let emailSubject = "";
      let emailHtml = "";

      if (isReschedule) {
        emailSubject = "Interview Rescheduled - Next Round";
        emailHtml = `
          <h2>Hello ${applicant.name},</h2>

          <p>Congratulations! You have been <strong>shortlisted</strong> after the video round.</p>
          <p>Your interview has been <strong>rescheduled</strong> with the following updated details:</p>

          <h3>📅 Updated Interview Schedule</h3>
          <p><strong>Date:</strong> ${interviewDate}</p>
          <p><strong>Time:</strong> ${interviewTime}</p>
          <p><strong>Zoom Meeting Link:</strong> <a href="${zoomLink}">Join Interview</a></p>

          <br/>
          <p>Please make sure to join on time with the updated schedule.</p>
          <p>We apologize for any inconvenience caused.</p>

          <p>Best wishes,<br/>Aaklan HR Team</p>
        `;
      } else {
        emailSubject = "Congratulations! You Are Shortlisted for Next Interview Round";
        emailHtml = `
          <h2>Hello ${applicant.name},</h2>

          <p>Congratulations! You have been <strong>shortlisted</strong> after the video round.</p>
          <p>We are excited to invite you to the next interview.</p>

          <h3>📅 Interview Schedule</h3>
          <p><strong>Date:</strong> ${interviewDate}</p>
          <p><strong>Time:</strong> ${interviewTime}</p>
          <p><strong>Zoom Meeting Link:</strong> <a href="${zoomLink}">Join Interview</a></p>

          <br/>
          <p>Please make sure to join on time.</p>

          <p>Best wishes,<br/>Aaklan HR Team</p>
        `;
      }

      // Send Email
      await transporter.sendMail({
        from: `"Aaklan HR" <${process.env.SENDER_EMAIL}>`,
        to: applicant.email,
        subject: emailSubject,
        html: emailHtml,
      });

      const actionMessage = isReschedule ? "rescheduled" : "scheduled";
      return res.json({
        message: `Applicant shortlisted & interview ${actionMessage} email sent!`,
        applicant
      });
    }

    /* ======================================================
       INVALID DECISION
    ====================================================== */
    return res.status(400).json({
      message: "Invalid decision. Use 'shortlist' or 'reject'.",
    });

  } catch (error) {
    console.error("Video shortlist error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// Next stage controller
// export const nextStageController = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { 
//       status, 
//       technicalInterview, 
//       hrInterview,
//       // Dynamic offer letter fields from dashboard
//       name,
//       role,
//       dateOfJoining,
//       probationPeriod,
//       payCycleFrom,
//       payCycleTo,
//       ctc,
//       basicSalary,
//       houseRentAllowance,
//       providentFund,
//       securityAmount,
//       netSalary
//     } = req.body;

//     const applicant = await careerModel.findById(id);
//     if (!applicant) {
//       return res.status(404).json({ message: "Applicant not found." });
//     }

//     let emailSubject = "";
//     let emailHtml = "";
//     let isReschedule = false;
//     let offerLetterPdfPath = null;

//     // Update interview info if provided
//     if (status === "technicalInterview" && technicalInterview) {
//       // Check if this is a reschedule or first time scheduling
//       isReschedule = applicant.technicalInterview && 
//                     (applicant.technicalInterview.interviewDate || 
//                      applicant.technicalInterview.interviewTime || 
//                      applicant.technicalInterview.zoomLink);
      
//       applicant.technicalInterview = technicalInterview;
//       applicant.status = status;
      
//       emailSubject = isReschedule 
//         ? "Technical Interview Rescheduled - Aaklan" 
//         : "Technical Interview Scheduled - Aaklan";
      
//       emailHtml = `
//         <h3>Hello ${applicant.name},</h3>
//         <p>${isReschedule ? 'Your Technical Interview has been rescheduled.' : 'Congratulations! You have been shortlisted for the Technical Interview round.'}</p>
//         <p><strong>Interview Details:</strong></p>
//         <ul>
//           <li><strong>Date:</strong> ${new Date(technicalInterview.interviewDate).toLocaleDateString('en-IN', { 
//             weekday: 'long',
//             year: 'numeric',
//             month: 'long',
//             day: 'numeric'
//           })}</li>
//           <li><strong>Time:</strong> ${technicalInterview.interviewTime}</li>
//           <li><strong>Meeting Link:</strong> <a href="${technicalInterview.zoomLink}">Click here to join</a></li>
//         </ul>
//         <p>Please join 5-10 minutes before the scheduled time.</p>
//         <p>If you have any questions, please reply to this email.</p>
//         <br/>
//         <p>Best regards,<br/>Aaklan HR Team</p>
//       `;
//     } else if (status === "hrInterview" && hrInterview) {
//       // Check if this is a reschedule or first time scheduling
//       isReschedule = applicant.hrInterview && 
//                     (applicant.hrInterview.interviewDate || 
//                      applicant.hrInterview.interviewTime || 
//                      applicant.hrInterview.zoomLink);
      
//       applicant.hrInterview = hrInterview;
//       applicant.status = status;
      
//       emailSubject = isReschedule 
//         ? "HR Interview Rescheduled - Aaklan" 
//         : "HR Interview Scheduled - Aaklan";
      
//       emailHtml = `
//         <h3>Hello ${applicant.name},</h3>
//         <p>${isReschedule ? 'Your HR Interview has been rescheduled.' : 'Congratulations! You have cleared the technical round and are invited for the HR Interview.'}</p>
//         <p><strong>Interview Details:</strong></p>
//         <ul>
//           <li><strong>Date:</strong> ${new Date(hrInterview.interviewDate).toLocaleDateString('en-IN', {
//             weekday: 'long',
//             year: 'numeric',
//             month: 'long',
//             day: 'numeric'
//           })}</li>
//           <li><strong>Time:</strong> ${hrInterview.interviewTime}</li>
//           <li><strong>Meeting Link:</strong> <a href="${hrInterview.zoomLink}">Click here to join</a></li>
//         </ul>
//         <p>Please join 5-10 minutes before the scheduled time.</p>
//         <p>If you have any questions, please reply to this email.</p>
//         <br/>
//         <p>Best regards,<br/>Aaklan HR Team</p>
//       `;
//     } else if (["technicalInterview_cleared", "hrInterview_cleared", "offered", "rejected"].includes(status)) {
//       applicant.status = status;
      
//       if (status === "technicalInterview_cleared") {
//         emailSubject = "Technical Interview Cleared - Aaklan";
//         emailHtml = `
//           <h3>Congratulations ${applicant.name}!</h3>
//           <p>We are pleased to inform you that you have successfully cleared the Technical Interview.</p>
//           <p>Our HR team will contact you soon for the next round.</p>
//           <p>Best regards,<br/>Aaklan HR Team</p>
//         `;
//       } else if (status === "hrInterview_cleared") {
//         emailSubject = "HR Interview Cleared - Aaklan";
//         emailHtml = `
//           <h3>Congratulations ${applicant.name}!</h3>
//           <p>We are pleased to inform you that you have successfully cleared the HR Interview.</p>
//           <p>Our team will contact you soon regarding the next steps.</p>
//           <p>Best regards,<br/>Aaklan HR Team</p>
//         `;
//       } else if (status === "offered") {
//         // Prepare offer data from request body
//         const offerData = {
//           name: name || applicant.name,
//           role: role || applicant.appliedPosition,
//           dateOfJoining: dateOfJoining || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
//           probationPeriod: probationPeriod || "6 months",
//           payCycleFrom: payCycleFrom || "1st",
//           payCycleTo: payCycleTo || "30th/31st",
//           ctc: parseFloat(ctc) || 0,
//           basicSalary: parseFloat(basicSalary) || 0,
//           houseRentAllowance: parseFloat(houseRentAllowance) || 0,
//           providentFund: parseFloat(providentFund) || 0,
//           securityAmount: parseFloat(securityAmount) || 0,
//           netSalary: parseFloat(netSalary) || 0
//         };

//         // Save offer data to applicant
//         applicant.offerLetter = {
//           dateOfJoining: offerData.dateOfJoining,
//           probationPeriod: offerData.probationPeriod,
//           ctc: offerData.ctc,
//           basicSalary: offerData.basicSalary,
//           houseRentAllowance: offerData.houseRentAllowance,
//           providentFund: offerData.providentFund,
//           securityAmount: offerData.securityAmount,
//           netSalary: offerData.netSalary,
//           payCycleFrom: offerData.payCycleFrom,
//           payCycleTo: offerData.payCycleTo
//         };

//         // Generate offer letter PDF with dynamic data
//         offerLetterPdfPath = await generateOfferLetterPDF(applicant, offerData);
        
//         emailSubject = "Congratulations! Job Offer from Aaklan";
//         emailHtml = `
//           <h3>Hello ${applicant.name},</h3>
//           <p>We are thrilled to inform you that you have been selected for the position of <strong>${offerData.role}</strong> at Aaklan!</p>
//           <p>Congratulations on your outstanding performance throughout the interview process.</p>
//           <p>Please find your formal offer letter attached with this email.</p>
//           <br/>
//           <p><strong>Key Offer Details:</strong></p>
//           <ul>
//             <li><strong>Position:</strong> ${offerData.role}</li>
//             <li><strong>Date of Joining:</strong> ${offerData.dateOfJoining}</li>
//             <li><strong>Net Salary:</strong> ₹${offerData.netSalary.toLocaleString('en-IN')}</li>
//             <li><strong>Probation Period:</strong> ${offerData.probationPeriod}</li>
//             <li><strong>Pay Cycle:</strong> ${offerData.payCycleFrom} to ${offerData.payCycleTo}</li>
//           </ul>
//           <br/>
//           <p>Please review the attached offer letter carefully and let us know your acceptance within 7 days.</p>
//           <p>Welcome to the Aaklan family! 🎉</p>
//           <p>Best regards,<br/>Aaklan HR Team</p>
//         `;
//       } else if (status === "rejected") {
//         emailSubject = "Update on Your Application - Aaklan";
//         emailHtml = `
//           <h3>Hello ${applicant.name},</h3>
//           <p>Thank you for your interest in the <strong>${applicant.appliedPosition}</strong> position at Aaklan.</p>
//           <p>After careful consideration, we regret to inform you that we have decided not to move forward with your application at this time.</p>
//           <p>We appreciate the time you invested in the application process and wish you the best in your future endeavors.</p>
//           <p>Best regards,<br/>Aaklan HR Team</p>
//         `;
//       }

//       // Send email for statuses other than 'offered' (offer email is sent separately with attachment)
//       if (["technicalInterview_cleared", "hrInterview_cleared", "rejected"].includes(status)) {
//         await transporter.sendMail({
//           from: `"Aaklan HR" <${process.env.SENDER_EMAIL}>`,
//           to: applicant.email,
//           subject: emailSubject,
//           html: emailHtml,
//         });
//       }
//     } else {
//       return res.status(400).json({ message: "Invalid stage/status." });
//     }

//     await applicant.save();

//     // Send email if moving to interview stage (technical or HR)
//     if ((status === "technicalInterview" && technicalInterview) || (status === "hrInterview" && hrInterview)) {
//       await transporter.sendMail({
//         from: `"Aaklan HR" <${process.env.SENDER_EMAIL}>`,
//         to: applicant.email,
//         subject: emailSubject,
//         html: emailHtml,
//       });
//     }

//     // Send email for offer stage with attachment
//     if (status === "offered" && offerLetterPdfPath) {
//       try {
//         await transporter.sendMail({
//           from: `"Aaklan HR" <${process.env.SENDER_EMAIL}>`,
//           to: applicant.email,
//           subject: emailSubject,
//           html: emailHtml,
//           attachments: [
//             {
//               filename: `Offer_Letter_${applicant.name.replace(/\s+/g, '_')}.pdf`,
//               path: offerLetterPdfPath,
//               contentType: 'application/pdf'
//             }
//           ]
//         });

//         // Clean up the temporary PDF file after successful email send
//         if (fs.existsSync(offerLetterPdfPath)) {
//           fs.unlinkSync(offerLetterPdfPath);
//         }
//       } catch (emailError) {
//         console.error("Email sending failed:", emailError);
//         // Clean up file even if email fails
//         if (offerLetterPdfPath && fs.existsSync(offerLetterPdfPath)) {
//           fs.unlinkSync(offerLetterPdfPath);
//         }
//         throw emailError;
//       }
//     }

//     const actionMessage = isReschedule ? "rescheduled" : "scheduled";
//     const successMessage = status.includes("_cleared") 
//       ? `Interview marked as cleared successfully.`
//       : status === "offered" 
//         ? "Offer extended successfully with dynamic offer letter."
//         : status === "rejected"
//           ? "Candidate rejected successfully."
//           : `Interview ${actionMessage} successfully.`;

//     return res.json({ 
//       success: true,
//       message: successMessage,
//       applicant 
//     });

//   } catch (error) {
//     console.error("Next stage error:", error);
//     return res.status(500).json({ 
//       message: "Internal Server Error",
//       error: error.message 
//     });
//   }
// };


// Helper function to safely delete files


// const deleteFile = async (filePath) => {
//   if (!filePath) return;
  
//   try {
//     const resolvedPath = path.resolve(filePath);
//     // Use fs.promises.unlink for async/await compatibility
//     await fs.promises.unlink(resolvedPath);
//   } catch (error) {
//     console.warn(`Failed to delete file: ${filePath}`, error.message);
//     // Don't throw error for file deletion failures
//   }
// };

// export const applyForCareer = async (req, res) => {
//   try {
//     const {
//       name,
//       email,
//       phone,
//       qualification,
//       hasExperience,
//       yearsOfExperience,
//       lastCompany,
//       jobProfile,
//       currentCTC,
//       expectedCTC,
//       noticePeriod,
//       companyBond,
//       relocate,
//       appliedPosition
//     } = req.body;

//     const resume = req.files?.resume?.[0];
//     const salarySlips = req.files?.salarySlips?.[0];

//     // ================= VALIDATIONS =================
//     const requiredFields = [
//       "name",
//       "email",
//       "phone",
//       "qualification",
//       "hasExperience",
//       "companyBond",
//       "relocate"
//     ];

//     for (const field of requiredFields) {
//       if (!req.body[field]) {
//         return res.status(400).json({
//           success: false,
//           message: `${field} is required`
//         });
//       }
//     }

//     if (!resume) {
//       return res.status(400).json({
//         success: false,
//         message: "Resume is required"
//       });
//     }

//     if (hasExperience === "yes" && !salarySlips) {
//       return res.status(400).json({
//         success: false,
//         message: "Salary slips are required for experienced candidates"
//       });
//     }

//     const existing = await careerModel.findOne({ email, appliedPosition });
//     if (existing) {
//       return res.status(400).json({
//         success: false,
//         message: "You have already applied for this position"
//       });
//     }

//     // ================= RESUME UPLOAD =================
//     let uploadedResume;
//     let resumePngPath;

//     try {
//       resumePngPath = await convertPdfToPng(resume.path);

//       uploadedResume = await cloudinary.uploader.upload(resumePngPath, {
//         folder: "career_resumes",
//         resource_type: "image"
//       });
//     } finally {
//       // Clean up files using the helper function
//       const filesToDelete = [
//         resume?.path,
//         resumePngPath
//       ].filter(Boolean);
      
//       await Promise.allSettled(
//         filesToDelete.map(file => deleteFile(file))
//       );
//     }

//     // ================= SALARY SLIP UPLOAD =================
//     let uploadedSalarySlips = null;
//     let salarySlipPngPath;

//     if (salarySlips) {
//       try {
//         salarySlipPngPath = await convertPdfToPng(salarySlips.path);

//         uploadedSalarySlips = await cloudinary.uploader.upload(
//           salarySlipPngPath,
//           {
//             folder: "career_salary_slips",
//             resource_type: "image"
//           }
//         );
//       } finally {
//         // Clean up files using the helper function
//         const filesToDelete = [
//           salarySlips?.path,
//           salarySlipPngPath
//         ].filter(Boolean);
        
//         await Promise.allSettled(
//           filesToDelete.map(file => deleteFile(file))
//         );
//       }
//     }

//     // ================= DATABASE ENTRY =================
//     const application = await careerModel.create({
//       name,
//       email,
//       phone,
//       qualification,
//       appliedPosition,
//       hasExperience,
//       yearsOfExperience: hasExperience === "yes" ? Number(yearsOfExperience) : 0,
//       lastCompany: hasExperience === "yes" ? lastCompany : null,
//       jobProfile: hasExperience === "yes" ? jobProfile : null,
//       currentCTC: hasExperience === "yes" ? Number(currentCTC) : null,
//       expectedCTC: hasExperience === "yes" ? Number(expectedCTC) : null,
//       noticePeriod: hasExperience === "yes" ? Number(noticePeriod) : null,
//       companyBond,
//       relocate,
//       resumeLink: uploadedResume.secure_url,
//       resumeName: resume.originalname,
//       salarySlipsLink: uploadedSalarySlips?.secure_url || null,
//       salarySlipsName: salarySlips?.originalname || null,
//       status: "applied"
//     });

//     // ================= EMAIL =================
//     try {
//       await transporter.sendMail({
//         from: `"HR Team" <${process.env.SENDER_EMAIL}>`,
//         to: email,
//         subject: "Application Received",
//         html: emailTemplates.applicationConfirmation(name, appliedPosition)
//       });
//     } catch (emailError) {
//       console.error("Email sending error:", emailError);
//       // Don't fail the whole request if email fails
//     }

//     // ================= RESPONSE =================
//     return res.status(201).json({
//       success: true,
//       message: "Application submitted successfully",
//       applicationId: application._id
//     });

//   } catch (error) {
//     console.error("Career Apply Error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Server error. Please try again later."
//     });
//   }
// };

// Next stage controller



const deleteFile = async (filePath) => {
  if (!filePath) return;
  
  try {
    const resolvedPath = path.resolve(filePath);
    
    // Check if file exists before trying to delete
    if (fs.existsSync(resolvedPath)) {
      await fs.promises.unlink(resolvedPath);
      console.log(`Successfully deleted file: ${filePath}`);
    } else {
      console.warn(`File not found, skipping deletion: ${filePath}`);
    }
  } catch (error) {
    console.warn(`Failed to delete file: ${filePath}`, error.message);
  }
};

export const applyForCareer = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      qualification,
      hasExperience,
      yearsOfExperience,
      lastCompany,
      jobProfile,
      currentCTC,
      expectedCTC,
      noticePeriod,
      companyBond,
      relocate,
      appliedPosition
    } = req.body;

    const resume = req.files?.resume?.[0];
    const salarySlips = req.files?.salarySlips?.[0];

    // ================= VALIDATIONS =================
    const requiredFields = [
      "name",
      "email",
      "phone",
      "qualification",
      "hasExperience",
      "companyBond",
      "relocate",
      "appliedPosition"
    ];

    for (const field of requiredFields) {
      if (!req.body[field]) {
        // Clean up uploaded files if validation fails
        if (resume?.path) await deleteFile(resume.path);
        if (salarySlips?.path) await deleteFile(salarySlips.path);
        
        return res.status(400).json({
          success: false,
          message: `${field} is required`
        });
      }
    }

    if (!resume) {
      return res.status(400).json({
        success: false,
        message: "Resume is required"
      });
    }

    if (hasExperience === "yes" && !salarySlips) {
      if (resume?.path) await deleteFile(resume.path);
      return res.status(400).json({
        success: false,
        message: "Salary slips are required for experienced candidates"
      });
    }

    const existing = await careerModel.findOne({ email, appliedPosition });
    if (existing) {
      if (resume?.path) await deleteFile(resume.path);
      if (salarySlips?.path) await deleteFile(salarySlips.path);
      
      return res.status(400).json({
        success: false,
        message: "You have already applied for this position"
      });
    }

    // ================= RESUME UPLOAD =================
  let uploadedResume = null;
  let resumeFilePath = resume?.path;

  try {
    // Read the PDF file as buffer
    const resumeBuffer = fs.readFileSync(resume.path);
    
    // Generate unique file name
    const uniqueFileName = `resume_${Date.now()}_${name.replace(/\s+/g, '_')}`;
    
    // Use CloudinaryService to upload PDF and convert to PNG pages
    const uploadResult = await CloudinaryService.uploadPDFAsImages(
      resumeBuffer,
      uniqueFileName,
      "career_resumes"
    );

    if (!uploadResult || !uploadResult.success) {
      throw new Error(uploadResult?.error || "Resume upload failed");
    }

    // Use only the first page URL as resumeLink
    uploadedResume = {
      secure_url: uploadResult.url, // This will be the first page URL
      originalname: resume.originalname
    };

  } catch (error) {
    console.error("Resume upload error:", error);
    if (resumeFilePath && fs.existsSync(resumeFilePath)) {
      await deleteFile(resumeFilePath);
    }
    return res.status(500).json({
      success: false,
      message: "Failed to upload resume: " + error.message
    });
  } finally {
    // Clean up uploaded file
    if (resumeFilePath && fs.existsSync(resumeFilePath)) {
      await deleteFile(resumeFilePath);
    }
  }

  // ================= SALARY SLIP UPLOAD =================
  let uploadedSalarySlips = null;
  let salarySlipFilePath = salarySlips?.path;

  if (salarySlips) {
    try {
      // Read the PDF file as buffer
      const salarySlipBuffer = fs.readFileSync(salarySlips.path);
      
      // Generate unique file name
      const uniqueFileName = `salary_slip_${Date.now()}_${name.replace(/\s+/g, '_')}`;
      
      // Use CloudinaryService to upload PDF and convert to PNG pages
      const uploadResult = await CloudinaryService.uploadPDFAsImages(
        salarySlipBuffer,
        uniqueFileName,
        "career_salary_slips"
      );

      if (!uploadResult || !uploadResult.success) {
        throw new Error(uploadResult?.error || "Salary slip upload failed");
      }

      // Use only the first page URL as salarySlipsLink
      uploadedSalarySlips = {
        secure_url: uploadResult.url, // This will be the first page URL
        originalname: salarySlips.originalname
      };

    } catch (error) {
      console.error("Salary slip upload error:", error);
      // If salary slip upload fails but resume was successful, continue with null salary slip
    } finally {
      // Clean up uploaded file
      if (salarySlipFilePath && fs.existsSync(salarySlipFilePath)) {
        await deleteFile(salarySlipFilePath);
      }
    }
  }

    // ================= DATABASE ENTRY =================
    const application = await careerModel.create({
      name,
      email,
      phone,
      qualification,
      appliedPosition,
      hasExperience,
      yearsOfExperience: hasExperience === "yes" ? Number(yearsOfExperience) || 0 : 0,
      lastCompany: hasExperience === "yes" ? lastCompany || null : null,
      jobProfile: hasExperience === "yes" ? jobProfile || null : null,
      currentCTC: hasExperience === "yes" ? Number(currentCTC) || null : null,
      expectedCTC: hasExperience === "yes" ? Number(expectedCTC) || null : null,
      noticePeriod: hasExperience === "yes" ? Number(noticePeriod) || null : null,
      companyBond,
      relocate,
      resumeLink: uploadedResume?.secure_url || null,
      resumeName: uploadedResume?.originalname || null,
      salarySlipsLink: uploadedSalarySlips?.secure_url || null,
      salarySlipsName: uploadedSalarySlips?.originalname || null,
      status: "applied"
    });

    // ================= EMAIL =================
    try {
      await transporter.sendMail({
        from: `"HR Team" <${process.env.SENDER_EMAIL}>`,
        to: email,
        subject: "Application Received",
        html: emailTemplates.applicationConfirmation(name, appliedPosition)
      });
    } catch (emailError) {
      console.error("Email sending error:", emailError);
      // Don't fail the whole request if email fails
    }

    // ================= RESPONSE =================
    return res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      applicationId: application._id
    });

  } catch (error) {
    console.error("Career Apply Error:", error);
    
    // Clean up any remaining files
    const resume = req.files?.resume?.[0];
    const salarySlips = req.files?.salarySlips?.[0];
    if (resume?.path) await deleteFile(resume.path);
    if (salarySlips?.path) await deleteFile(salarySlips.path);
    
    return res.status(500).json({
      success: false,
      message: "Server error. Please try again later."
    });
  }
};

export const nextStageController = async (req, res) => {
  try {
    const { id } = req.params;
    const { 
      status, 
      technicalInterview, 
      hrInterview,
      // Dynamic offer letter fields from dashboard
      name,
      role,
      dateOfJoining,
      probationPeriod,
      payCycleFrom,
      payCycleTo,
      ctc,
      basicSalary,
      houseRentAllowance,
      providentFund,
      securityAmount,
      netSalary
    } = req.body;

    const applicant = await careerModel.findById(id);
    if (!applicant) {
      return res.status(404).json({ 
        success: false,
        message: "Applicant not found." 
      });
    }

    let emailSubject = "";
    let emailHtml = "";
    let isReschedule = false;
    let offerLetterPdfPath = null;

    // Update interview info if provided
    if (status === "technicalInterview" && technicalInterview) {
      // Check if this is a reschedule or first time scheduling
      isReschedule = applicant.technicalInterview && 
                    (applicant.technicalInterview.interviewDate || 
                     applicant.technicalInterview.interviewTime || 
                     applicant.technicalInterview.zoomLink);
      
      applicant.technicalInterview = technicalInterview;
      applicant.status = status;
      
      emailSubject = isReschedule 
        ? "Technical Interview Rescheduled - Aaklan" 
        : "Technical Interview Scheduled - Aaklan";
      
      emailHtml = `
        <h3>Hello ${applicant.name},</h3>
        <p>${isReschedule ? 'Your Technical Interview has been rescheduled.' : 'Congratulations! You have been shortlisted for the Technical Interview round.'}</p>
        <p><strong>Interview Details:</strong></p>
        <ul>
          <li><strong>Date:</strong> ${new Date(technicalInterview.interviewDate).toLocaleDateString('en-IN', { 
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}</li>
          <li><strong>Time:</strong> ${technicalInterview.interviewTime}</li>
          <li><strong>Meeting Link:</strong> <a href="${technicalInterview.zoomLink}">Click here to join</a></li>
        </ul>
        <p>Please join 5-10 minutes before the scheduled time.</p>
        <p>If you have any questions, please reply to this email.</p>
        <br/>
        <p>Best regards,<br/>Aaklan HR Team</p>
      `;
    } else if (status === "hrInterview" && hrInterview) {
      // Check if this is a reschedule or first time scheduling
      isReschedule = applicant.hrInterview && 
                    (applicant.hrInterview.interviewDate || 
                     applicant.hrInterview.interviewTime || 
                     applicant.hrInterview.zoomLink);
      
      applicant.hrInterview = hrInterview;
      applicant.status = status;
      
      emailSubject = isReschedule 
        ? "HR Interview Rescheduled - Aaklan" 
        : "HR Interview Scheduled - Aaklan";
      
      emailHtml = `
        <h3>Hello ${applicant.name},</h3>
        <p>${isReschedule ? 'Your HR Interview has been rescheduled.' : 'Congratulations! You have cleared the technical round and are invited for the HR Interview.'}</p>
        <p><strong>Interview Details:</strong></p>
        <ul>
          <li><strong>Date:</strong> ${new Date(hrInterview.interviewDate).toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}</li>
          <li><strong>Time:</strong> ${hrInterview.interviewTime}</li>
          <li><strong>Meeting Link:</strong> <a href="${hrInterview.zoomLink}">Click here to join</a></li>
        </ul>
        <p>Please join 5-10 minutes before the scheduled time.</p>
        <p>If you have any questions, please reply to this email.</p>
        <br/>
        <p>Best regards,<br/>Aaklan HR Team</p>
      `;
    } else if (["technicalInterview_cleared", "hrInterview_cleared", "offered", "rejected"].includes(status)) {
      applicant.status = status;
      
      if (status === "technicalInterview_cleared") {
        emailSubject = "Technical Interview Cleared - Aaklan";
        emailHtml = `
          <h3>Congratulations ${applicant.name}!</h3>
          <p>We are pleased to inform you that you have successfully cleared the Technical Interview.</p>
          <p>Our HR team will contact you soon for the next round.</p>
          <p>Best regards,<br/>Aaklan HR Team</p>
        `;
      } else if (status === "hrInterview_cleared") {
        emailSubject = "HR Interview Cleared - Aaklan";
        emailHtml = `
          <h3>Congratulations ${applicant.name}!</h3>
          <p>We are pleased to inform you that you have successfully cleared the HR Interview.</p>
          <p>Our team will contact you soon regarding the next steps.</p>
          <p>Best regards,<br/>Aaklan HR Team</p>
        `;
      } else if (status === "offered") {
        // Prepare offer data from request body
        const offerData = {
          name: name || applicant.name,
          role: role || applicant.appliedPosition,
          dateOfJoining: dateOfJoining || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
          probationPeriod: probationPeriod || "6 months",
          payCycleFrom: payCycleFrom || "1st",
          payCycleTo: payCycleTo || "30th/31st",
          ctc: parseFloat(ctc) || 0,
          basicSalary: parseFloat(basicSalary) || 0,
          houseRentAllowance: parseFloat(houseRentAllowance) || 0,
          providentFund: parseFloat(providentFund) || 0,
          securityAmount: parseFloat(securityAmount) || 0,
          netSalary: parseFloat(netSalary) || 0
        };

        // Save offer data to applicant
        applicant.offerLetter = {
          dateOfJoining: offerData.dateOfJoining,
          probationPeriod: offerData.probationPeriod,
          ctc: offerData.ctc,
          basicSalary: offerData.basicSalary,
          houseRentAllowance: offerData.houseRentAllowance,
          providentFund: offerData.providentFund,
          securityAmount: offerData.securityAmount,
          netSalary: offerData.netSalary,
          payCycleFrom: offerData.payCycleFrom,
          payCycleTo: offerData.payCycleTo
        };

        // Generate offer letter PDF with dynamic data
        offerLetterPdfPath = await generateOfferLetterPDF(applicant, offerData);
        
        emailSubject = "Congratulations! Job Offer from Aaklan";
        emailHtml = `
          <h3>Hello ${applicant.name},</h3>
          <p>We are thrilled to inform you that you have been selected for the position of <strong>${offerData.role}</strong> at Aaklan!</p>
          <p>Congratulations on your outstanding performance throughout the interview process.</p>
          <p>Please find your formal offer letter attached with this email.</p>
          <br/>
          <p><strong>Key Offer Details:</strong></p>
          <ul>
            <li><strong>Position:</strong> ${offerData.role}</li>
            <li><strong>Date of Joining:</strong> ${offerData.dateOfJoining}</li>
            <li><strong>Net Salary:</strong> ₹${offerData.netSalary.toLocaleString('en-IN')}</li>
            <li><strong>Probation Period:</strong> ${offerData.probationPeriod}</li>
            <li><strong>Pay Cycle:</strong> ${offerData.payCycleFrom} to ${offerData.payCycleTo}</li>
          </ul>
          <br/>
          <p>Please review the attached offer letter carefully and let us know your acceptance within 7 days.</p>
          <p>Welcome to the Aaklan family! 🎉</p>
          <p>Best regards,<br/>Aaklan HR Team</p>
        `;
      } else if (status === "rejected") {
        emailSubject = "Update on Your Application - Aaklan";
        emailHtml = `
          <h3>Hello ${applicant.name},</h3>
          <p>Thank you for your interest in the <strong>${applicant.appliedPosition}</strong> position at Aaklan.</p>
          <p>After careful consideration, we regret to inform you that we have decided not to move forward with your application at this time.</p>
          <p>We appreciate the time you invested in the application process and wish you the best in your future endeavors.</p>
          <p>Best regards,<br/>Aaklan HR Team</p>
        `;
      }

      // Send email for statuses other than 'offered' (offer email is sent separately with attachment)
      if (["technicalInterview_cleared", "hrInterview_cleared", "rejected"].includes(status)) {
        try {
          await transporter.sendMail({
            from: `"Aaklan HR" <${process.env.SENDER_EMAIL}>`,
            to: applicant.email,
            subject: emailSubject,
            html: emailHtml,
          });
        } catch (emailError) {
          console.error("Email sending error:", emailError);
          // Continue even if email fails
        }
      }
    } else {
      return res.status(400).json({ 
        success: false,
        message: "Invalid stage/status." 
      });
    }

    await applicant.save();

    // Send email if moving to interview stage (technical or HR)
    if ((status === "technicalInterview" && technicalInterview) || (status === "hrInterview" && hrInterview)) {
      try {
        await transporter.sendMail({
          from: `"Aaklan HR" <${process.env.SENDER_EMAIL}>`,
          to: applicant.email,
          subject: emailSubject,
          html: emailHtml,
        });
      } catch (emailError) {
        console.error("Interview email sending error:", emailError);
        // Continue even if email fails
      }
    }

    // Send email for offer stage with attachment
    if (status === "offered" && offerLetterPdfPath) {
      try {
        await transporter.sendMail({
          from: `"Aaklan HR" <${process.env.SENDER_EMAIL}>`,
          to: applicant.email,
          subject: emailSubject,
          html: emailHtml,
          attachments: [
            {
              filename: `Offer_Letter_${applicant.name.replace(/\s+/g, '_')}.pdf`,
              path: offerLetterPdfPath,
              contentType: 'application/pdf'
            }
          ]
        });
      } catch (emailError) {
        console.error("Offer email sending failed:", emailError);
        // Don't throw, just log
      } finally {
        // Clean up the temporary PDF file
        await deleteFile(offerLetterPdfPath);
      }
    }

    const actionMessage = isReschedule ? "rescheduled" : "scheduled";
    const successMessage = status.includes("_cleared") 
      ? `Interview marked as cleared successfully.`
      : status === "offered" 
        ? "Offer extended successfully with dynamic offer letter."
        : status === "rejected"
          ? "Candidate rejected successfully."
          : `Interview ${actionMessage} successfully.`;

    return res.json({ 
      success: true,
      message: successMessage,
      applicant 
    });

  } catch (error) {
    console.error("Next stage error:", error);
    return res.status(500).json({ 
      success: false,
      message: "Internal Server Error",
      error: error.message 
    });
  }
};