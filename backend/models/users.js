const UserSchema = new mongoose.Schema({
  _id: ObjectId,
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['student', 'organizer', 'mentor', 'admin','leader'], 
    default: 'student' 
  },
  skills: [String], // e.g. ['frontend', 'backend', 'design']
  profilePic: String, // Cloudinary URL
  bio: String,
  teams: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Team' }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
