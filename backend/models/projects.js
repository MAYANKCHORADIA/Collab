const ProjectSchema = new mongoose.Schema({
  _id: ObjectId,
  team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
  title: { type: String, required: true },
  description: String,
  startDate: Date,
  endDate: Date,
  status: { 
    type: String, 
    enum: ['planning', 'active', 'completed'], 
    default: 'planning' 
  },
  tasks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Task' }],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
}
);

module.exports = mongoose.model('Project', ProjectSchema);