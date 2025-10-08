import { Schema, model, Types } from "mongoose";

const AnswerOptionSchema = new Schema({
  text: { type: String, required: true }, // текст варианта
  isCorrect: { type: Boolean, default: false }, // если ✓ — true, иначе false
});

const QuestionSchema = new Schema({
  text: { type: String, required: true }, // текст вопроса
  options: { type: [AnswerOptionSchema], default: [] }, // варианты ответа
});

const AssignmentSchema = new Schema(
  {
    creator: { type: Types.ObjectId, ref: "User", required: true }, // кто создал
    type: {
      type: String,
      enum: ["lection", "laboratory", "practice"],
      required: true,
    },
    subject: { type: String, required: true }, // предмет
    files: { type: [String], default: [] }, // массив путей/URL к файлам
    questions: { type: [QuestionSchema], default: [] }, // вопросы теста
    maxScore: { type: Number, required: true }, // максимальный балл
    groups: { type: [String], default: [] }, // список групп
    dueDate: { type: Date, required: true }, // дедлайн
  },
  { timestamps: true }
);

AssignmentSchema.pre("validate", function (next) {
  if (!this.files.length && !this.questions.length) {
    return next(new Error("Задание должно содержать файл или вопросы"));
  }
  next();
});

AssignmentSchema.statics.findBySubject = async function(subject: string) {
  return await this.find({ subject });
};

export default model("Assignment", AssignmentSchema);
