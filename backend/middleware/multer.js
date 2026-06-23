import multer from "multer";

const storage = multer.memoryStorage();

// Single Upload

export const singleUpload = multer({ storage }).single("file");

// Multiple upload upto  5 images

// export const multipleUpload = multer({ storage }).array("file", 5);
export const multipleUpload = multer({ storage }).array("files", 5);

