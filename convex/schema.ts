import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  carEntries: defineTable({
    vehicleType: v.union(v.literal("বাস"), v.literal("মাইক্রোবাস")),
    vehicleNumber: v.string(),
    representativeName: v.string(),
    representativePhone: v.string(),
    district: v.string(),
    thana: v.string(),
    parkingLocation: v.string(),
    driverPhone: v.optional(v.string()),
    staffCount: v.number(),
    createdAt: v.number(),
  })
    .index("by_vehicle_number", ["vehicleNumber"])
    .index("by_created_at", ["createdAt"]),

  parkingAreas: defineTable({
    area_name: v.string(),
    isActive: v.optional(v.boolean()),
  }),

  formSettings: defineTable({
    key: v.string(), // যেমন: "car_entry_form"
    isEnabled: v.boolean(),
  }).index("by_key", ["key"]),
});