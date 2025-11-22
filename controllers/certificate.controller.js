// certificateGenerator.js
import path from "path";
import { PrismaClient } from "@prisma/client";
import { generateCertificate } from "../functions/certificate.js";
import mailCertificate from "../utils/certificatemailer.utils.js";
import { z } from "zod";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const prisma = new PrismaClient();
// Middleware function to handle generating certificates upon receiving a POST request
// Define the Zod schema

// Middleware function to handle generating certificates upon receiving a POST request
export const certificategenerator = async (req, res, next) => {
  try {
    // Validate the request body
    const validatedData = req.body;

    // Fetch all entries from the database
    const certificates = await prisma.certificate.findMany();

    // Generate certificate for each entry
    for (const certificate of certificates) {
      await generateCertificate(certificate, validatedData.outputPath);
      await mailCertificate(
        certificate,
        validatedData.outputPath,
        validatedData.emailSubject,
        validatedData.emailBody
      );
    }

    res.status(200).send("Certificates generated successfully");
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ errors: error.errors });
    }
    console.error("Error generating certificates:", error);
    res.status(500).send("Internal Server Error");
  }
};

export const AddCertificateHolder = async (req, res, next) => {
  try {
    const data = req.body;
    const newCertificate = await prisma.certificate.create({ data });
    return res.status(200).json({ success: true, data: newCertificate });
  } catch (error) {
    console.log(error);
    return res
      .status(400)
      .json({ success: false, error: "Failed To Create Event" });
  }
};
export const DeleteCertificateHolder = async (req, res, next) => {
  try {
    const id = parseInt(req.params?.id);
    const DeletedCertificate = await prisma.certificate.delete({
      where: {
        id: id,
      },
    });
    return res.status(200).json({ success: true, data: DeletedCertificate });
  } catch (error) {
    console.log(error);
    return res
      .status(400)
      .json({ success: false, error: "Failed To Delete Certificate" });
  }
};
export const UpdateCertificateHolder = async (req, res, next) => {
  try {
    const id = parseInt(req.params?.id);
    const data = req.body;
    console.log(data)
    const UpdatedCertificate = await prisma.certificate.update({
      where: {
        id: id,
      },
      data:{
        ...data
      },
    });
    return res.status(200).json({ success: true, data: UpdatedCertificate });
  } catch (error) {
    console.log(error);
    return res
      .status(400)
      .json({ success: false, error: "Failed To Update Certificate" });
  }
};
export const MailCertificateHolder = async (req, res, next) => {
  try {
    const id = parseInt(req.params?.id);
    const data = req.body;
    const Certificate = await prisma.certificate.findFirst({
      where: {
        id: id,
      },
    });
    const outputPath = path.join(process.cwd(),"uploads","certificates");
    console.log(outputPath);
    await generateCertificate(Certificate, outputPath);
    await mailCertificate(
      Certificate,
      outputPath,
      data.emailSubject,
      data.emailBody
    );

    return res.status(200).json({ success: true, data: Certificate });
  } catch (error) {
    console.log(error);
    return res
      .status(400)
      .json({ success: false, error: "Failed To Mail Certificate" });
  }
};
