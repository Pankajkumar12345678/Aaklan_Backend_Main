// import path from "path";
// import * as pdfPoppler from "pdf-poppler";

// export const convertPdfToPng = async (pdfPath) => {
//   try {
//     const outputDir = path.dirname(pdfPath);
//     const prefix = `resume_${Date.now()}`;

//     let options = {
//       format: "png",
//       out_dir: outputDir,
//       out_prefix: prefix,
//       page: 1,
//     };

//     await pdfPoppler.convert(pdfPath, options);

//     const finalPngPath = path.join(outputDir, `${prefix}-1.png`);
//     return finalPngPath;

//   } catch (error) {
//     console.error("PDF to PNG conversion error:", error);
//     throw error;
//   }
// };


// // import path from "path";
// // import { fromPath } from "pdf2pic";

// // export const convertPdfToPng = async (pdfPath) => {
// //   try {
// //     const outputDir = path.dirname(pdfPath);
// //     const prefix = `resume_${Date.now()}`;

// //     const convert = fromPath(pdfPath, {
// //       density: 150,
// //       saveFilename: prefix,
// //       savePath: outputDir,
// //       format: "png",
// //       width: 1240,
// //       height: 1754,
// //     });

// //     // convert first page
// //     const result = await convert(1);

// //     return result.path; // final PNG path
// //   } catch (error) {
// //     console.error("PDF to PNG conversion error:", error);
// //     throw error;
// //   }
// // };
