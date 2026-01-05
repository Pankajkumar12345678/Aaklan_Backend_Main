import express from "express";
import multer from "multer";
import {
  applyForCareer,
  getAllApplicants,
  nextStageController,
  sendTopicEmail,
  shortlistApplicant,
  submitVideo,
  videoShortlistController,
} from "../Controllers/careerController.js";

const careerRoutes = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + '-' + file.originalname);
  }
});

// File filter for PDFs
const pdfFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Only PDF files are allowed'), false);
  }
};

const upload = multer({ 
  storage: storage,
  fileFilter: pdfFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  }
});

// For video uploads (memory buffer)
const uploadVideo = multer({ 
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit for videos
  }
});

// Routes

// Apply for a career (accepts multiple files and fields)
careerRoutes.post("/apply", 
  upload.fields([
    { name: 'resume', maxCount: 1 },
    { name: 'salarySlips', maxCount: 1 }
  ]), 
  applyForCareer
);

// Shortlist or Reject an applicant
careerRoutes.put("/shortlist/:id", shortlistApplicant);

// Send topic email (only for shortlisted applicants)
careerRoutes.post("/send-topic/:id", sendTopicEmail);

// Get all applicants
careerRoutes.get("/applicants", getAllApplicants);

// Submit video response (video upload)
careerRoutes.post("/upload-video", uploadVideo.single("video"), submitVideo);

// Video shortlist or reject
careerRoutes.put("/video-screening/:id", videoShortlistController);

careerRoutes.put("/next-stage/:id", nextStageController);

export default careerRoutes;