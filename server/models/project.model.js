import mongoose from 'mongoose'

export const PROJECT_STATUSES = ['Dead', 'Being Revived', 'Revived']
export const CAUSES_OF_DEATH = [
  'Scope creep',
  'Lost motivation',
  'No time',
  'Too hard',
  'New shiny idea',
  'Exams',
  'Engine or framework update',
  'Other',
]

const ProjectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: 'Project name is required',
      maxlength: [100, 'Project name cannot be more than 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      required: 'Description is required',
      maxlength: [2000, 'Description cannot be more than 2000 characters'],
    },
    repoLink: {
      type: String,
      trim: true,
      required: 'Repository link is required',
      match: [/^https?:\/\/.+/, 'Repository link must start with http:// or https://'],
    },
    techStack: {
      type: [String],
      default: [],
    },
    causeOfDeath: {
      type: String,
      enum: {
        values: CAUSES_OF_DEATH,
        message: `Cause of death must be one of: ${CAUSES_OF_DEATH.join(', ')}`,
      },
      default: 'Other',
    },
    epitaph: {
      type: String,
      trim: true,
      maxlength: [200, 'Epitaph cannot be more than 200 characters'],
    },
    status: {
      type: String,
      enum: {
        values: PROJECT_STATUSES,
        message: `Status must be one of: ${PROJECT_STATUSES.join(', ')}`,
      },
      default: 'Dead',
    },
    respects: {
      type: Number,
      default: 0,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: 'Owner is required',
    },
    adoptedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    revivedLink: {
      type: String,
      trim: true,
      match: [/^https?:\/\/.+/, 'Revived link must start with http:// or https://'],
    },
  },
  { timestamps: true }
)

// Indexes so the graveyard and My Projects queries don't scan every project
ProjectSchema.index({ status: 1, createdAt: -1 })
ProjectSchema.index({ owner: 1, createdAt: -1 })
ProjectSchema.index({ adoptedBy: 1, updatedAt: -1 })

export default mongoose.model('Project', ProjectSchema)
