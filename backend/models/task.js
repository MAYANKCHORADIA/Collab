const TaskSchema = new mongoose.Schema({
  _id: ObjectId,
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  title: { type: String, required: true },
  description: String,
  status: { 
    type: String, 
    enum: ['todo', 'in-progress', 'done'], 
    default: 'todo' 
  },
  assignees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  dependencies: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Task' }],
  estimatedHours: Number,
  actualHours: Number,
  startDate: Date,
  endDate: Date,
  createdAt: { type: Date, default: Date.now }
}
);

module.exports = mongoose.model('Task', TaskSchema);