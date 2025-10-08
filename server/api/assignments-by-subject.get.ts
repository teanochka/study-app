import Assignment from "../models/Assignment"

export default defineEventHandler(async (event) => {
  const subject = getQuery(event).subject
  if (!subject) return []
  return await Assignment.find({ subject })
})