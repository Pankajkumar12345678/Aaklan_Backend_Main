// import { GoogleGenerativeAI } from "@google/generative-ai";
// import dotenv from "dotenv";
// dotenv.config();

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// export const generateTopic1 = async (position) => {
//   try {
//     const model = genAI.getGenerativeModel({
//       model: "gemini-2.0-flash",   
//     });

//     const prompt = `
//       Generate one single, short, professional video interview question.
//       The question must be relevant to the job role: "${position}".
//       Keep the tone formal and clear.
//       Do NOT include introduction text, explanation, or bullet points.
//       Only output the question itself.
//     `;

//     const response = await model.generateContent(prompt);

//     const text = response.response.text();
//     return text.trim();

//   } catch (error) {
//     console.error("Gemini ERROR:", error);
//     return `Default Topic for ${position}: Please explain why you are suitable for this role.`;
//   }
// };





import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Static fallback questions (FREE & SAFE)
const STATIC_TOPICS = {
  "Senior Python Instructor":
    "Explain Python decorators and give a real-world use case.",

  "Full Stack Developer":
    "Explain how authentication and authorization work in a MERN stack application.",

  "Robotics & AI Trainer":
    "Explain how sensors and actuators work together in a basic robotics system.",

  "Operations Manager":
    "How would you improve operational efficiency in an education-focused organization?",

  "Digital Marketing Specialist":
    "Explain the difference between SEO and SEM and how you would use both in a campaign.",

  "Mobile App Developer (Flutter)":
    "Explain the widget lifecycle in Flutter and how state management works.",

  "Admissions Counselor":
    "How would you handle a student who is interested but hesitant to enroll?",

  "Web Development Instructor":
    "Explain how JavaScript works in the browser and how it interacts with HTML and CSS.",

  "Content Marketing Manager":
    "How do you create a content strategy that drives both traffic and conversions?",

  "Data Science Mentor":
    "Explain the difference between supervised and unsupervised learning with examples."
};


// Gemini models to try (order matters)
const MODELS_TO_TRY = [
  "gemini-2.0-flash",
  "gemini-1.5-flash",
  "gemini-pro",
];

export const generateTopic1 = async (position) => {
  const prompt = `
Generate one single, short, professional video interview question.
The question must be relevant to the job role: "${position}".
Only output the question itself.
`;

  // Try Gemini models one by one
  for (const modelName of MODELS_TO_TRY) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      const response = await model.generateContent(prompt);
      const text = response.response.text().trim();

      if (text) {
        console.log(` Gemini worked with model: ${modelName}`);
        return text;
      }
    } catch (err) {
      console.warn(` Model failed: ${modelName}`);
    }
  }

  //  Static fallback (always works, 100% free)
  console.log(" Using static fallback topic");

  return (
    STATIC_TOPICS[position] ||
    `Please explain why you are suitable for the role of ${position}.`
  );
};

