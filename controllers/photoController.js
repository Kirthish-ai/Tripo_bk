const Photo = require('../models/Photo');

// Get all photos for a trip
exports.getPhotos = async (req, res) => {
    try {
        const photos = await Photo.find({ tripId: req.params.tripId })
            .populate('uploadedBy', 'username')
            .sort({ createdAt: -1 });
        res.json(photos);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// Add a photo
exports.addPhoto = async (req, res) => {
    try {
        const { tripId, imageUrl, caption, location, date } = req.body;

        const photo = new Photo({
            tripId,
            imageUrl,
            caption,
            location,
            date: date || new Date(),
            uploadedBy: req.user.userId
        });

        await photo.save();

        const populatedPhoto = await Photo.findById(photo._id)
            .populate('uploadedBy', 'username');

        res.status(201).json(populatedPhoto);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// Update a photo
exports.updatePhoto = async (req, res) => {
    try {
        const { caption, location } = req.body;

        const photo = await Photo.findByIdAndUpdate(
            req.params.id,
            { caption, location },
            { new: true }
        ).populate('uploadedBy', 'username');

        if (!photo) {
            return res.status(404).json({ message: 'Photo not found' });
        }

        res.json(photo);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// Delete a photo
exports.deletePhoto = async (req, res) => {
    try {
        const photo = await Photo.findByIdAndDelete(req.params.id);

        if (!photo) {
            return res.status(404).json({ message: 'Photo not found' });
        }

        res.json({ message: 'Photo deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
