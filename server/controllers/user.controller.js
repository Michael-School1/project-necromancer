import extend from 'lodash/extend.js'
import User from '../models/user.model.js'
import errorHandler from '../helpers/dbErrorHandler.js'

const create = async (req, res) => {
  const { name, email, password } = req.body || {}
  const user = new User({ name, email, password })
  try {
    await user.save()
    return res.status(201).json({ message: 'Successfully signed up!', user })
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

const list = async (req, res) => {
  try {
    const users = await User.find().select('name email createdAt updatedAt')
    return res.json(users)
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

const userByID = async (req, res, next, id) => {
  try {
    const user = await User.findById(id)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    req.profile = user
    next()
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

const read = (req, res) => {
  return res.json(req.profile)
}

const update = async (req, res) => {
  try {
    const { name, email, password } = req.body || {}
    const changes = {}
    if (name !== undefined) changes.name = name
    if (email !== undefined) changes.email = email
    if (password !== undefined) changes.password = password
    if (Object.keys(changes).length === 0) {
      return res.status(400).json({ error: 'Nothing to update. Allowed fields: name, email, password' })
    }

    const user = extend(req.profile, changes)
    await user.save()
    return res.json(user)
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

const remove = async (req, res) => {
  try {
    const deletedUser = req.profile
    await deletedUser.deleteOne()
    return res.json({ message: 'User successfully deleted!', user: deletedUser })
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) })
  }
}

export default { create, list, userByID, read, update, remove }
