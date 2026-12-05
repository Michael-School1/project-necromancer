import mongoose from 'mongoose'
import Project, { PROJECT_STATUSES, CAUSES_OF_DEATH } from '../models/project.model.js'
import errorHandler from '../helpers/dbErrorHandler.js'

const EDITABLE_FIELDS = ['name', 'description', 'repoLink', 'techStack', 'causeOfDeath', 'epitaph']

const pickEditableFields = (body) => {
  const source = body && typeof body === 'object' ? body : {}
  const picked = {}
  for (const field of EDITABLE_FIELDS) {
    if (source[field] !== undefined) picked[field] = source[field]
  }
  return picked
}

const isValidId = (id) =>
  mongoose.Types.ObjectId.isValid(id) && String(new mongoose.Types.ObjectId(id)) === id

const sameUser = (a, b) => a && b && String(a._id || a) === String(b._id || b)

const populateUsers = (query) =>
  query.populate('owner', 'name email').populate('adoptedBy', 'name email')

const create = async (req, res) => {
  try {
    const data = pickEditableFields(req.body)
    if (Object.keys(data).length === 0) {
      return res.status(400).json({ error: 'Request body is empty or has no valid project fields' })
    }
    const project = await Project.create({ ...data, owner: req.auth._id })
    return res.status(201).json({ message: 'Project buried in the graveyard.', project })
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

const list = async (req, res) => {
  try {
    const { status, tech, cause, search } = req.query
    const filter = {}

    if (status !== undefined) {
      if (!PROJECT_STATUSES.includes(status)) {
        return res.status(400).json({ error: `Invalid status. Use one of: ${PROJECT_STATUSES.join(', ')}` })
      }
      filter.status = status
    }
    if (cause !== undefined) {
      if (!CAUSES_OF_DEATH.includes(cause)) {
        return res.status(400).json({ error: `Invalid cause. Use one of: ${CAUSES_OF_DEATH.join(', ')}` })
      }
      filter.causeOfDeath = cause
    }
    if (tech !== undefined) {
      filter.techStack = { $regex: `^${String(tech).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' }
    }
    if (search !== undefined && String(search).trim() !== '') {
      const safe = String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      filter.$or = [
        { name: { $regex: safe, $options: 'i' } },
        { description: { $regex: safe, $options: 'i' } },
      ]
    }

    // .lean() returns plain objects, which is faster for read-only lists
    const projects = await populateUsers(Project.find(filter)).sort({ createdAt: -1 }).lean()
    return res.json(projects)
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

const listMine = async (req, res) => {
  try {
    const buried = await populateUsers(Project.find({ owner: req.auth._id })).sort({ createdAt: -1 }).lean()
    const adopted = await populateUsers(Project.find({ adoptedBy: req.auth._id })).sort({ updatedAt: -1 }).lean()
    return res.json({ buried, adopted })
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

const projectByID = async (req, res, next, id) => {
  try {
    if (!isValidId(id)) {
      return res.status(400).json({ error: `Invalid project id: ${id}` })
    }
    const project = await populateUsers(Project.findById(id))
    if (!project) {
      return res.status(404).json({ error: 'Project not found' })
    }
    req.project = project
    next()
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

const read = (req, res) => {
  return res.json(req.project)
}

const isOwner = (req, res, next) => {
  if (!sameUser(req.project.owner, req.auth._id)) {
    return res.status(403).json({ error: 'Only the owner of this project can do that' })
  }
  next()
}

const update = async (req, res) => {
  try {
    const changes = pickEditableFields(req.body)
    if (Object.keys(changes).length === 0) {
      return res.status(400).json({ error: `Nothing to update. Allowed fields: ${EDITABLE_FIELDS.join(', ')}` })
    }
    req.project.set(changes)
    await req.project.save()
    return res.json(req.project)
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

const remove = async (req, res) => {
  try {
    const deletedProject = req.project
    await deletedProject.deleteOne()
    return res.json({ message: 'Project removed from the graveyard.', project: deletedProject })
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

const resurrect = async (req, res) => {
  try {
    const project = req.project
    if (sameUser(project.owner, req.auth._id)) {
      return res.status(400).json({ error: 'You cannot resurrect your own project' })
    }
    if (project.status !== 'Dead') {
      return res.status(409).json({ error: `This project is already ${project.status.toLowerCase()}` })
    }
    project.status = 'Being Revived'
    project.adoptedBy = req.auth._id
    await project.save()
    await project.populate('adoptedBy', 'name email')
    return res.json({ message: 'The ritual has begun. Project is being revived.', project })
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

const abandon = async (req, res) => {
  try {
    const project = req.project
    if (!sameUser(project.adoptedBy, req.auth._id)) {
      return res.status(403).json({ error: 'Only the necromancer reviving this project can abandon it' })
    }
    if (project.status !== 'Being Revived') {
      return res.status(409).json({ error: 'Only a project that is being revived can be abandoned' })
    }
    project.status = 'Dead'
    project.adoptedBy = null
    await project.save()
    return res.json({ message: 'The project has returned to the grave.', project })
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

const revive = async (req, res) => {
  try {
    const project = req.project
    if (!sameUser(project.adoptedBy, req.auth._id)) {
      return res.status(403).json({ error: 'Only the necromancer reviving this project can mark it revived' })
    }
    if (project.status !== 'Being Revived') {
      return res.status(409).json({ error: 'Only a project that is being revived can be marked revived' })
    }
    const { revivedLink } = req.body || {}
    if (!revivedLink) {
      return res.status(400).json({ error: 'revivedLink is required (link to the finished repo or demo)' })
    }
    project.status = 'Revived'
    project.revivedLink = revivedLink
    await project.save()
    return res.json({ message: 'IT LIVES! Project revived.', project })
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

const payRespects = async (req, res) => {
  try {
    const project = await populateUsers(
      Project.findByIdAndUpdate(req.project._id, { $inc: { respects: 1 } }, { new: true })
    )
    return res.json({ message: 'F. Respects paid.', respects: project.respects, project })
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

export default {
  create,
  list,
  listMine,
  projectByID,
  read,
  isOwner,
  update,
  remove,
  resurrect,
  abandon,
  revive,
  payRespects,
}
