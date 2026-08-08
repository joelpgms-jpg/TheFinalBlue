import { Schema, model, models } from "mongoose";

const RegistrationSchema = new Schema(
  {
    personal: {
      fullName: { type: String, required: true },
      email: { type: String, required: true, index: true },
      phone: { type: String },
      institution: { type: String },
      department: { type: String },
      year: { type: String },
      city: { type: String },
      state: { type: String },
      linkedin: { type: String }
    },
    idea: {
      title: { type: String, required: true },
      problem: { type: String },
      description: { type: String },
      targetUsers: { type: String },
      stage: { type: String },
      discussedBefore: { type: String },
      goals: { type: String },
      guidanceNeeded: [{ type: String }],
      notes: { type: String }
    },
    confirmation: { type: Boolean, required: true },
    status: { type: String, default: "submitted" },
    mentorAssigned: { type: String, default: "" },
    followupNotes: { type: String, default: "" },
    createdAt: { type: Date, default: Date.now },
    emailLower: { type: String, required: true, unique: true }
  },
  { timestamps: true }
);

RegistrationSchema.pre("validate", function (next) {
  // @ts-ignore
  if (this.personal && this.personal.email) {
    // @ts-ignore
    this.emailLower = this.personal.email.toLowerCase();
  }
  next();
});

export const Registration = models.Registration || model("Registration", RegistrationSchema);