import { z } from "zod";

export const commentSchema = z.object({
  content: z
    .string()
    .trim()
    .min(5, "Bình luận phải có ít nhất 5 ký tự.")
    .max(600, "Bình luận tối đa 600 ký tự."),
});

export type CommentFormValues = z.infer<typeof commentSchema>;
