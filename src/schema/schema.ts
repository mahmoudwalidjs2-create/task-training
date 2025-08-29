import z from "zod";

const taskInputSchema = z.object({
  title: z.string().min(3, { message: "Title is So Small" }),
  description: z.string().min(3, { message: "Description is So Small" }),
  userDetails: z.object({
    name: z.string(),
    phone: z.string(),
    city: z.string(),
  }),
});

const taskSchema = taskInputSchema.extend({
  done: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
  userDetails: taskInputSchema.shape.userDetails.extend({
    publicIp: z.string(),
  }),
});

const tasksResponseSchema = z.array(taskSchema);

export type taskInputT = z.infer<typeof taskInputSchema>;
export type taskT = z.infer<typeof taskSchema>;
export type tasksResponseT = z.infer<typeof tasksResponseSchema>;

export { taskSchema, taskInputSchema, tasksResponseSchema };
