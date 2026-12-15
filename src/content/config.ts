import { defineCollection, z } from 'astro:content';

const projectCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    year: z.number().int().min(2019).max(2030),
    status: z.enum(['completed', 'ongoing', 'planned']),
    category: z.enum(['robot', 'outreach', 'education', 'competition']),
    tags: z.array(z.string()),
    image: z.string().optional(),
    github: z.string().url().optional(),
    demo: z.string().url().optional(),
    achievements: z.array(z.string()).optional(),
    teamMembers: z.array(z.string()).optional(),
  }),
});

const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.date(),
    author: z.string(),
    tags: z.array(z.string()),
    image: z.string().optional(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

const eventCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    location: z.string(),
    type: z.enum(['competition', 'workshop', 'outreach', 'meeting']),
    status: z.enum(['upcoming', 'ongoing', 'completed']),
    image: z.string().optional(),
    registrationLink: z.string().url().optional(),
    maxParticipants: z.number().int().optional(),
  }),
});

export const collections = {
  projects: projectCollection,
  blog: blogCollection,
  events: eventCollection,
};
