import jwt from 'jsonwebtoken'
import { expressjwt } from 'express-jwt'
import User from '../models/user.model.js'
import config from '../../config/config.js'

const signin = async (req, res) => {
  try {
    const { email, password } = req.body || {}
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }

    const user = await User.findOne({ email: String(email).toLowerCase() }).select('+password')
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    const match = await user.authenticate(password)
    if (!match) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    const token = jwt.sign({ _id: user._id }, config.jwtSecret, { expiresIn: '1d' })
    res.cookie('t', token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 })

    return res.json({
      token,
      user: { _id: user._id, name: user.name, email: user.email },
    })
  } catch {
    return res.status(401).json({ error: 'Could not sign in' })
  }
}

const signout = (req, res) => {
  res.clearCookie('t')
  return res.status(200).json({ message: 'Signed out' })
}

const requireSignin = expressjwt({
  secret: config.jwtSecret,
  algorithms: ['HS256'],
  requestProperty: 'auth',
  getToken: (req) => {
    const authHeader = req.headers.authorization
    if (authHeader && authHeader.split(' ')[0] === 'Bearer') {
      return authHeader.split(' ')[1]
    }
    if (req.cookies && req.cookies.t) {
      return req.cookies.t
    }
    return undefined
  },
})

const hasAuthorization = (req, res, next) => {
  const authorized = req.profile && req.auth && String(req.profile._id) === String(req.auth._id)
  if (!authorized) {
    return res.status(403).json({ error: 'User is not authorized' })
  }
  next()
}

export default { signin, signout, requireSignin, hasAuthorization }
