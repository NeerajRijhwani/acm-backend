import { Router } from "express";
import { verifyToken } from "../jwt/jwt.js";
import { validate } from "../middlewares/validator.middleware.js";
import {
  AddCertificateHolder,
  DeleteCertificateHolder,
  MailCertificateHolder,
  UpdateCertificateHolder
} from "../controllers/certificate.controller.js";
import {
  certificateGenerationSchema,
  CertificateSchema,
} from "../schemas/certificate.schema.js";

const certificaterouter = new Router();

certificaterouter
  .route("/")
  .post(verifyToken, validate(CertificateSchema), AddCertificateHolder);
certificaterouter
  .route("/:id")
  .delete(verifyToken, DeleteCertificateHolder);
certificaterouter
  .route("/mailcertificate/:id")
  .post(
    verifyToken,
    validate(certificateGenerationSchema),
    MailCertificateHolder
  );
certificaterouter.route("/:id").patch(verifyToken,validate(CertificateSchema),UpdateCertificateHolder)
export default certificaterouter;
