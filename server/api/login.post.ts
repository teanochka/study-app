// import { z } from 'zod'

// const bodySchema = z.object({
//   email: z.string().email(),
//   password: z.string().min(8)
// })

// export default defineEventHandler(async (event) => {
//   const { email, password } = await readValidatedBody(event, bodySchema.parse)

//   if (email === 'admin@admin.com' && password === 'iamtheadmin') {
//     // set the user session in the cookie
//     // this server util is auto-imported by the auth-utils module
//     await setUserSession(event, {
//       user: {
//         name: 'John Doe'
//       }
//     })
//     return {}
//   }
//   throw createError({
//     statusCode: 401,
//     message: 'Bad credentials'
//   })
// })

// server/api/login.post.ts
import User from "../models/User"  // путь к твоей модели User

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
    }
  })

  return { message: 'Logged in successfully' }
})

