const TeamSchema = new mongoose.Schema({
  _id: ObjectId,
  name: { type: String, required: true },
  description: String,
  members: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      role: { type: String, enum: ['leader', 'member'], default: 'member' }
    }
  ],
  createdAt: { type: Date, default: Date.now }
}
);

module.exports = mongoose.model('Team', TeamSchema);