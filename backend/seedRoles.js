import { Role } from "./models/Role.js";
import mongoose from "mongoose";

export const ensureDefaultRoles = async () => {
  try {
    console.log("Mongoose connected DB name:", mongoose.connection.name);
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log("Current collections in DB:", collections.map(c => c.name));

    const existingAdmin = await Role.findOne({ name: "admin" });
    if (!existingAdmin) {
      await Role.create({
        name: "admin",
        description: "Default Administrator role with full platform control"
      });
      console.log("✅ Default 'admin' role created in MongoDB");
    }

    const existingUser = await Role.findOne({ name: "user" });
    if (!existingUser) {
      await Role.create({
        name: "user",
        description: "Default User role with standard buyer permissions"
      });
      console.log("✅ Default 'user' role created in MongoDB");
    }
  } catch (error) {
    console.error("❌ Error seeding default roles:", error);
  }
};
