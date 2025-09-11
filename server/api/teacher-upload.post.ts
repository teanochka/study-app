import { defineEventHandler, readMultipartFormData } from "h3";
import fs from "fs/promises";
import path from "path";
import Assignment from "../models/Assignment";
import User from "../models/User";

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event);
  if (!session?.user) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }
  const teacherId = await User.getIdByUsername(session.user.username);

  const form = await readMultipartFormData(event);
  if (!form)
    throw createError({ statusCode: 400, statusMessage: "Нет данных" });

  function getField(name: string): string | null {
    const field = form.find((f) => f.name === name && !f.filename);
    return field?.data?.toString() ?? null;
  }

  const type = getField("type");
  const subject = getField("subject");
  const maxScore = getField("maxScore");
  const groups = getField("groups");
  const dueDate = getField("dueDate");
  const questionsRaw = getField("questions");

  const questions = questionsRaw ? JSON.parse(questionsRaw) : [];

  // Создаём документ задания в MongoDB
  const newAssignment = await Assignment.create({
    type,
    subject,
    maxScore,
    groups,
    dueDate,
    questions,
    creator: teacherId,
    files: [],
  });
  
  const assignmentId = newAssignment._id.toString();

  // Папка для файлов
  const uploadDir = path.join(
    process.cwd(),
    "uploads",
    teacherId.toString(),
    "assignments",
    assignmentId
  );
  await fs.mkdir(uploadDir, { recursive: true });

  const savedFiles: string[] = [];
  for (const file of form) {
    if (!file.filename || !file.data || file.name === "assignmentData")
      continue;
    const filePath = path.join(uploadDir, file.filename);
    await fs.writeFile(filePath, file.data);
    savedFiles.push(
      `/uploads/${teacherId}/assignments/${assignmentId}/${file.filename}`
    );
  }

  // Обновляем документ задания с путями к файлам
  newAssignment.files = savedFiles;
  await newAssignment.save();

  return {
    message: "Задание успешно создано",
    Assignment: newAssignment,
  };
});
