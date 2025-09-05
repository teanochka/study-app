import User from "../models/User"

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { full_name, username, password, role } = body

  const existingUser = await User.findOne({ username })
  if (existingUser) {
    throw createError({
      statusCode: 409,
      message: 'Username already exists',
    })
  }

  const newUser = await User.create({
    full_name,
    username,
    password,
    role,
  })

  await setUserSession(event, {
    user: {
      username: newUser.username,
      full_name: newUser.full_name,
      role: newUser.role,
    }
  })

  return { message: 'User registered successfully' }
})
