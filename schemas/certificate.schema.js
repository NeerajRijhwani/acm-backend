import { z } from "zod";

export const certificateGenerationSchema = z.object({
  // outputPath: z.string().nonempty("Output path is required"),
  emailSubject: z.string().nonempty("Email subject is required"),
  emailBody: z.string().nonempty("Email body is required"),
});

export const CertificateSchema = z.object({
  uniqueid: z.coerce.number(),
  name: z.string().nonempty("name is required"),
  email: z.string().email().nonempty("email is required"),
  college: z.string().nonempty("college name is required"),
  startdate: z.string().nonempty("start date is required"),
  enddate: z.string().nonempty("End date is required"),
  position: z.coerce.number(),
  course: z.string().nonempty("course is required"),
  enrollment: z.string().nonempty("enrollment is required"),
});
