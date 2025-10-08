import { Schema, model } from "mongoose";

const GroupSchema = new Schema({
  name: { type: String, required: true, unique: true },
  subjects: { type: [String], default: [] },
});

GroupSchema.statics.findByName = async function (name: string) {
  return await this.findOne({ name });
};


GroupSchema.statics.getSubjectsByGroup = async function (name: string) {
  const group = await this.findOne({ name });
  return group ? group.subjects : [];
};

export default model("Group", GroupSchema);