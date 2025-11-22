import { Router } from "express";
import { verifyToken } from "../jwt/jwt.js";
import { upload } from "../middlewares/multer.middleware.js";
import {
  getTeam,
  teamUpdate,
  UpdateTeamMember,
  DeleteTeamMember,
  UpdateTeamMemberProfileImage,
} from "../controllers/team.controller.js";
import { validate } from "../middlewares/validator.middleware.js";
import { addandupdateteamMemberSchema } from "../schemas/teamupdate.schema.js";
const teamRouter = new Router();

teamRouter.route("/").get(verifyToken, getTeam);
teamRouter.route("/").post(
  upload.fields([
    {
      name: "profile_image",
      maxCount: 1,
    },
  ]),
  verifyToken,
  validate(addandupdateteamMemberSchema),
  teamUpdate
);

teamRouter
  .route("/:_id")
  .patch(verifyToken, validate(addandupdateteamMemberSchema), UpdateTeamMember);
teamRouter.route("/updateprofileimage/:_id").patch(
  upload.fields([
    {
      name: "profile_image",
      maxCount: 1,
    },
  ]),
  verifyToken,
  UpdateTeamMemberProfileImage
);
teamRouter.delete("/:_id", verifyToken, DeleteTeamMember);
export default teamRouter;
