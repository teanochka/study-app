export default defineNuxtRouteMiddleware(async (to) => {
  const { loggedIn, user, fetch } = useUserSession()
  await fetch()

  if (!loggedIn.value) return navigateTo('/login')
  if (user.value?.role !== 'teacher') return navigateTo('/')
})
