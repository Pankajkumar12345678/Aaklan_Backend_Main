import cloudinary from "../Config/cloudinary.js";
import streamifier from 'streamifier'; // Install: npm install streamifier

class CloudinaryService {
    async uploadFile(fileBuffer, fileName, folder = "employees") {
        try {
            return await new Promise((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream(
                    {
                        folder,
                        resource_type: "image",
                        public_id: fileName.replace(/\.[^/.]+$/, ""),
                        use_filename: true,
                        unique_filename: true,
                        format: "png", 
                    },
                    (error, result) => {
                        if (error) return reject(error);

                        resolve({
                            success: true,
                            url: result.secure_url,
                            public_id: result.public_id,
                            format: result.format,
                            resource_type: result.resource_type,
                        });
                    }
                );

                uploadStream.end(fileBuffer);
            });
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async uploadBase64File(base64Data, fileName, folder = "employees") {
        try {
            const result = await cloudinary.uploader.upload(base64Data, {
                folder,
                resource_type: "image",
                public_id: fileName.replace(/\.[^/.]+$/, ""),
                use_filename: true,
                unique_filename: true,
                format: "png",  
            });

            return {
                success: true,
                url: result.secure_url,
                public_id: result.public_id,
                format: result.format,
                resource_type: result.resource_type,
            };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async deleteFile(publicId) {
        try {
            const result = await cloudinary.uploader.destroy(publicId, {
                resource_type: "image" 
            });

            return {
                success: result.result === "ok",
                result,
            };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // PDF KO MULTIPLE PAGES MEIN CONVERT KARNE KE LIYE
    async uploadPDFAsImages(fileBuffer, fileName, folder = "employees") {
        try {
            return await new Promise((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream(
                    {
                        folder,
                        resource_type: "image",
                        public_id: fileName.replace(/\.[^/.]+$/, ""),
                        use_filename: true,
                        unique_filename: true,
                        format: "png",
                        pages: true,
                    },
                    (error, result) => {
                        if (error) {
                            console.error("Cloudinary upload error:", error);
                            return reject(error);
                        }

                        // Generate page URLs for all pages
                        const page_urls = Array.from({ length: result.pages || 1 }, (_, i) => 
                            cloudinary.url(result.public_id, {
                                format: 'png',
                                page: i + 1
                            })
                        );

                        resolve({
                            success: true,
                            url: result.secure_url,
                            public_id: result.public_id,
                            format: result.format,
                            resource_type: result.resource_type,
                            pages: result.pages || 1,
                            page_urls,
                        });
                    }
                );

                // Upload the buffer
                uploadStream.end(fileBuffer);
            });
        } catch (error) {
            console.error("uploadPDFAsImages error:", error);
            return { success: false, error: error.message };
        }
    }
}

export default new CloudinaryService();