import { group } from "console"
import User from "../models/User" 

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { username, password } = body

  const user = await User.findOne({ username })

  if (!user || user.password !== password) {
    // если не найден или пароль не совпадает
    throw createError({
      statusCode: 401,
      message: 'Bad credentials',
    })
  }

  await setUserSession(event, {
    user: {
      username: user.username,
      full_name: user.full_name,
      role: user.role,
      group: user.group,
    }
  })

  return { message: 'Logged in successfully' }
})

