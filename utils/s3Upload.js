const multer = require('multer');
const multerS3 = require('multer-s3');
const { S3 } = require('@aws-sdk/client-s3');
require('dotenv').config();

// Initialize S3 Client
const s3 = new S3({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    }
});

// Function to handle file uploads
const s3Upload = (bucketName = process.env.AWS_S3_BUCKET_NAME) => {
    return multer({
        storage: multerS3({
            s3: s3,
            bucket: bucketName,
            acl: 'public-read',
            metadata: (req, file, cb) => {
                cb(null, { fieldName: file.fieldname });
            },
            contentType: multerS3.AUTO_CONTENT_TYPE,
            key: (req, file, cb) => {
                const fileName = `uploads/${Date.now()}-${file.originalname}`;
                cb(null, fileName);
            }
        }),
        limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
    });
};

module.exports = s3Upload;
