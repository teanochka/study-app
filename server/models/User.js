import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  full_name: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'teacher'], default: 'student' },
})

// Создание пользователя
userSchema.statics.createUser = async function (userData) {
  const existingUser = await this.findOne({ username: userData.username })
  if (existingUser) {
    throw new Error('Login already exists!')
  }

  const newUser = new this(userData)
  return await newUser.save()
}

// Обновление пользователя по логину
userSchema.statics.updateUserByUsername = async function (username, updates) {
  const updatedUser = await this.findOneAndUpdate({ username }, updates, {
    new: true,
    runValidators: true,
  })
  if (!updatedUser) {
    throw new Error('User not found')
  }
  return updatedUser
}

export default mongoose.model('User', userSchema)
