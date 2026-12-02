const multer=require('multer');
const path=require('path');
const fs=require('fs');

fs.mkdirSync('uploads',{recursive:true});

const storage=multer.diskStorage({
    destination: (req,file,cb)=>{
        cb(null,'uploads/')},
        filename:(req,file,cb)=>{
            cb(null,`${Date.now()}-${Math.round(Math.random()*1e6)}${path.extname(file.originalname)}`)
        }  
    })

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) return cb(null, true);
  cb(new Error('Sirf image file allowed hai'));
};

module.exports = multer({ storage, fileFilter, limits: { fileSize: 2 * 1024 * 1024 } }); // max 2MB