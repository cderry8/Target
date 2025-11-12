const Staff = require('../model/staffmodel');
const cloudinary = require('../config/cloudinary');
const multer = require('multer');

const storage = multer.memoryStorage();
const upload = multer({ storage }).single('image');

const sanitize = (str) => {
  return str.replace(/[<>$'"`]/g, '').trim();
};

const uploadToCloudinary = (fileBuffer, mimetype) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { resource_type: 'image' },
      (err, result) => {
        if (err) return reject(err);
        resolve(result.secure_url);
      }
    );
    stream.end(fileBuffer);
  });
};


const createStaff = async (req, res) => {
  upload(req, res, async (err) => {
    if (err) return res.status(400).json({ message: err.message });

    try {
      const { name, role, bio } = req.body;

      if (!name || !role || !bio || !req.file) {
        return res.status(400).json({ message: 'Name, role, bio, and image are required.' });
      }

      const cleanName = sanitize(name);
      const cleanRole = sanitize(role);
      const cleanBio = sanitize(bio);


      const imageUrl = await uploadToCloudinary(req.file.buffer, req.file.mimetype);

      const staff = await Staff.create({
        name: cleanName,
        role: cleanRole,
        bio: cleanBio,
        image: imageUrl,
      });

      res.status(201).json(staff);
    } catch (err) {
      console.error('Create Staff Error:', err.message);
      res.status(500).json({ message: 'Server error while creating staff.' });
    }
  });
};

// @desc Get all staff
const getAllStaff = async (req, res) => {
  try {
    const staff = await Staff.find().sort({ createdAt: -1 });
    res.json(staff);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch staff.' });
  }
};

// @desc Update staff
const updateStaff = async (req, res) => {
  try {
    const updatedFields = {};
    if (req.body.name) updatedFields.name = sanitize(req.body.name);
    if (req.body.role) updatedFields.role = sanitize(req.body.role);
    if (req.body.bio) updatedFields.bio = sanitize(req.body.bio);

    const updatedStaff = await Staff.findByIdAndUpdate(
      req.params.id,
      updatedFields,
      { new: true }
    );

    if (!updatedStaff) {
      return res.status(404).json({ message: 'Staff not found.' });
    }

    res.json(updatedStaff);
  } catch (err) {
    res.status(500).json({ message: 'Error updating staff.' });
  }
};

// @desc Delete staff
const deleteStaff = async (req, res) => {
  try {
    const staff = await Staff.findByIdAndDelete(req.params.id);
    if (!staff) {
      return res.status(404).json({ message: 'Staff not found.' });
    }
    res.json({ message: 'Staff deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting staff.' });
  }
};

module.exports = {
  createStaff,
  getAllStaff,
  updateStaff,
  deleteStaff,
};
