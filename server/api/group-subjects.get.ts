import Group from "../models/Group"
export default defineEventHandler(async (event) => {
  const group = getQuery(event).group
  console.log("Запрошена группа:", group)
  if (!group) return []
  const subjects = await Group.getSubjectsByGroup(group)
  console.log("Найденные предметы:", subjects)
  return subjects
})