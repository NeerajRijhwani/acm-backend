import { z } from "zod";

export const addandupdateteamMemberSchema = z.object({
  name: z.string().nonempty("Name is required"),
  designation: z.string().nonempty("Designation is required"),
  linkedin: z.string().url().nonempty("linkedin is required"),
  github: z.string().url().nonempty("github is required"),
  instagram: z.string().url().nonempty("instagram is required"),
  year: z.coerce.number(),
  category: z.enum(["Office_Bearers", "Team_Members"]),
});
