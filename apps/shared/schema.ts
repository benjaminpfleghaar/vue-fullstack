import z from "zod";

export const feedbackSchema = z.string().trim().nonempty().max(50);
export const feedbackObjectSchema = z.strictObject({ feedback: feedbackSchema });
