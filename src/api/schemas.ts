import { z } from 'zod';

export const PostSchema = z.object({
  id: z.number().int(),
  userId: z.number().int(),
  title: z.string(),
  body: z.string(),
});

export const PostListSchema = z.array(PostSchema);

export const NewPostSchema = z.object({
  title: z.string().min(1),
  body: z.string().min(1),
  userId: z.number().int(),
});

export type Post = z.infer<typeof PostSchema>;
export type NewPost = z.infer<typeof NewPostSchema>;
