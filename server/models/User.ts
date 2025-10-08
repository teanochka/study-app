import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  full_name: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'teacher'], default: 'student' },
  group: { type: String, required: false},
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

// Поиск id пользователя по имени
userSchema.statics.getIdByUsername = async function (username: string) {
  const user = await this.findOne({ username }).select('_id');
  if (!user) throw new Error('User not found');
  return user._id;
}

export default mongoose.model('User', userSchema)


