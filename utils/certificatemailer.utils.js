// mailCertificate.js
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function mailCertificate(
  certificate,
  certificatePath,
  EmailSubject,
  EmailBody
) {
  try {
    // Create a Nodemailer transporter using SMTP
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com", // Your SMTP server hostname
      port: 587,
      secure: false, // Set to true if your SMTP server requires secure connection
      auth: {
        user: process.env.EMAIL_ID,
        pass: process.env.EMAIL_PASSWORD,
      },
    });
    const file = path.join(certificatePath, certificate.enrollment + ".png");
    // Read the certificate file as an attachment
    const attachment = {
      filename: `${certificate.enrollment + ".png"}`,
      content: fs.createReadStream(file),
    };

    // Configure email options
    const mailOptions = {
      from: process.env.EMAIL_ID,
      to: certificate.email,
      subject: EmailSubject || "Certificate of Completion",
      text: EmailBody || "Please find your certificate attached.",
      attachments: [attachment],
    };

    // Send the email
    const info = await transporter.sendMail(mailOptions);
    console.log("Certificate email sent:", info.response);
  } catch (error) {
    console.error("Error sending certificate email:", error);
    throw error;
  }
}

export default mailCertificate;
