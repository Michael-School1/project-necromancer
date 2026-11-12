import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: 'Name is required',
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
      match: [/.+@.+\..+/, 'Please fill a valid email address'],
      required: 'Email is required',
    },
    password: {
      type: String,
      required: 'Password is required',
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
  },
  { timestamps: true }
)

UserSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next()
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
  next()
})

UserSchema.methods.authenticate = function authenticate(plainText) {
  return bcrypt.compare(plainText, this.password)
}

UserSchema.set('toJSON', {
  transform: (doc, returnedUser) => {
    delete returnedUser.password
    return returnedUser
  },
})

export default mongoose.model('User', UserSchema)
