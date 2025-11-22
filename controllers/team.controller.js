import { PrismaClient } from "@prisma/client";
import fs from "fs";
const prisma = new PrismaClient();
export const teamUpdate = async (req, res, next) => {
  try {
    console.log("Request body:", req.body);
    console.log("Request files:", req.files);

    const { name, designation, linkedin, github, instagram, year, category } =
      req.body;

    const profile_image = req.files?.profile_image?.[0]?.path;

    if (!profile_image) {
      return res
        .status(400)
        .json({ message: "Please upload image required details" });
    }

    const newTeamMember = await prisma.teamUpdate.create({
      data: {
        photoUrl: profile_image,

        name,
        linkedin,
        github,
        instagram,
        year,
        category,
        designation,
      },
    });

    return res.status(200).json({ message: "Added", data: newTeamMember });
  } catch (error) {
    console.error("Error in teamUpdate:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
export const getTeam = async (req, res, next) => {
  const data = await prisma.teamUpdate.findMany();

  return res.status(200).json({ data });
};
export const UpdateTeamMemberProfileImage = async (req, res, next) => {
  try {
    let UpdatedTeamMember = null;
    await prisma.$transaction(async (tx) => {
      console.log("Available models:", Object.keys(tx));
      const TeamMember_id = parseInt(req.params?._id);
      const profile_image = req.files?.profile_image?.[0]?.path;
      if (!profile_image) {
        return res
          .status(400)
          .json({ message: "new profile image is required" });
      }

      const teammember = await tx.teamUpdate.findUnique({
        where: {
          id: TeamMember_id,
        },
      });
      const filepath = teammember.photoUrl;
      UpdatedTeamMember = await tx.teamUpdate.update({
        where: {
          id: TeamMember_id,
        },
        data: {
          photoUrl: profile_image,
        },
      });
      try {
        fs.unlinkSync(filepath);
      } catch (err) {
        console.log("File not deleted");
        throw err;
      }
    });
    return res
      .status(200)
      .json({ message: "Updated Successfully", data: UpdatedTeamMember });
  } catch (errors) {
    console.log(errors);
    return res.status(500).json({ message: "Something went wrong" });
  }
};
export const UpdateTeamMember = async (req, res, next) => {
  try {
    const TeamMember_id = parseInt(req.params?._id);
    const { name, designation, linkedin, github, instagram, category, year } =
      req.body;
    const UpdatedTeamMember = await prisma.teamUpdate.update({
      where: {
        id: TeamMember_id,
      },
      data: {
        name,
        linkedin,
        github,
        instagram,
        year,
        category,
        designation,
      },
    });
    return res
      .status(200)
      .json({ message: "Updated Successfully", data: UpdatedTeamMember });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "something went wrong", error: error });
  }
};

export const DeleteTeamMember = async (req, res, next) => {
  try {
    let deletedteamMember = null;
    await prisma.$transaction(async (tx) => {
      const TeamMember_id = Number(req.params?._id);
      deletedteamMember = await tx.teamUpdate.delete({
        where: { id: TeamMember_id },
      });
      console.log(deletedteamMember);
      const filepath = deletedteamMember.photoUrl;
      try {
        fs.unlinkSync(filepath);
      } catch (err) {
        console.log("File not deleted");
        throw err;
      }
    });
    return res.status(200).json({
      message: "Team Member deleted successfully",
      data: deletedteamMember,
    });
  } catch (errors) {
    console.log(errors);
    return res.status(500).json({ message: "Something went wrong" });
  }
};
