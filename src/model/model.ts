import mongoose, { Document, Schema } from "mongoose";

// TypeScript Interface based on Zod schema
export interface IUserDetails {
  publicIp: string;
  name: string;
  phone: string;
  city: string;
}

export interface ITask extends Document {
  title: string;
  description: string;
  done: boolean;
  createdAt: Date;
  updatedAt: Date;
  userDetails: IUserDetails;
}

// UserDetails Subschema
const userDetailsSchema = new Schema<IUserDetails>({
  publicIp: { type: String, required: true },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  city: { type: String, required: true },
});

// Main Task Schema
const taskSchema = new Schema<ITask>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      minlength: [3, "Title is So Small"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      minlength: [3, "Description is So Small"],
    },
    done: { type: Boolean, required: true },
    createdAt: { type: Date, required: true, default: Date.now },
    updatedAt: { type: Date, required: true, default: Date.now },
    userDetails: { type: userDetailsSchema, required: true },
  },
  {
    timestamps: true,
  }
);

// Update `updatedAt` before saving
taskSchema.pre<ITask>("save", function (next) {
  this.updatedAt = new Date();
  next();
});

const TaskModel = mongoose.model<ITask>("task", taskSchema, "Tasks");

export default TaskModel;
