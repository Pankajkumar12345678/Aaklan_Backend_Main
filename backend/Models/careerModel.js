import mongoose from "mongoose";

const careerSchema = new mongoose.Schema(
  {
    /* ---------------- Basic Details ---------------- */
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    appliedPosition: { type: String, required: true },
    qualification: { type: String, required: true },

    /* ---------------- Resume ---------------- */
    resumeLink: {
      type: String,
      default: null,
    },
    resumeName: {
      type: String,
      default: null,
    },

    /* ---------------- Experience ---------------- */
    hasExperience: {
      type: String,
      enum: ["yes", "no"],
      required: true,
    },
    yearsOfExperience: {
      type: Number,
      default: 0,
    },
    lastCompany: {
      type: String,
      default: null,
    },
    jobProfile: {
      type: String,
      default: null,
    },
    currentCTC: {
      type: Number,
      default: null,
    },
    expectedCTC: {
      type: Number,
      default: null,
    },
    noticePeriod: {
      type: Number,
      default: null,
    },

    salarySlipsLink: {
      type: String,
      default: null,
    },
    salarySlipsName: {
      type: String,
      default: null,
    },

    /* ---------------- Agreements ---------------- */
    companyBond: {
      type: String,
      enum: ["yes", "no"],
      required: true,
    },
    relocate: {
      type: String,
      enum: ["yes", "no"],
      required: true,
    },

    /* ---------------- Application Status ---------------- */
    status: {
      type: String,
      enum: [
        "applied",
        "resume_shortlisted",
        "resume_rejected",
        "topic_sent",
        "video_submitted",
        "video_shortlisted",
        "video_rejected",
        
        // Technical Interview stages 
        "technicalInterview",          
        "technicalInterview_cleared",   
        "technicalInterview_rejected", 
        
        // HR Interview stages
        "hrInterview",                  
        "hrInterview_cleared",          
        "hrInterview_rejected",         
        
        // Final stages
        "offered",
        "hired",
        "rejected",
      ],
      default: "applied",
    },

    /* ---------------- Screening ---------------- */
    topic: { type: String, default: null },
    videoUrl: { type: String, default: null },

    /* ---------------- Interviews ---------------- */
    technicalInterview: {
      interviewDate: { type: Date, default: null },
      interviewTime: { type: String, default: null },
      zoomLink: { type: String, default: null },
    },

    hrInterview: {
      interviewDate: { type: Date, default: null },
      interviewTime: { type: String, default: null },
      zoomLink: { type: String, default: null },
    },

    /* ---------------- Offer ---------------- */
    offerLetter: {
      dateOfJoining: { type: Date, default: null },
      probationPeriod: { type: String, default: null },
      ctc: { type: Number, default: null },
      basicSalary: { type: Number, default: null },
      houseRentAllowance: { type: Number, default: null },
      providentFund: { type: Number, default: null },
      securityAmount: { type: Number, default: null },
      netSalary: { type: Number, default: null },
      offerLetterLink: { type: String, default: null },
    },
  },
  {
    timestamps: true, 
  }
);

export default mongoose.model("Career", careerSchema);
