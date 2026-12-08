import { mutation, query } from "./_generated/server";
import { v, ConvexError } from "convex/values";

export const createCarEntry = mutation({
  args: {
    vehicleType: v.union(v.literal("বাস"), v.literal("মাইক্রোবাস")),
    vehicleNumber: v.string(),
    representativeName: v.string(),
    representativePhone: v.string(),
    district: v.string(),
    thana: v.string(),
    parkingLocation: v.string(),
    driverPhone: v.optional(v.string()),
    staffCount: v.string(), // ফর্ম থেকে string হিসেবে আসলে number-এ কনভার্ট হবে
  },
  handler: async (ctx, args) => {
    // ফর্ম বন্ধ থাকলে সেভ হতে দেবে না
    const setting = await ctx.db
      .query("formSettings")
      .withIndex("by_key", (q) => q.eq("key", "car_entry_form"))
      .unique();

    if (setting && !setting.isEnabled) {
      throw new ConvexError("এন্ট্রি ফর্মটি বর্তমানে বন্ধ রয়েছে।");
    }

    const parsedStaffCount = Number(args.staffCount);
    if (!Number.isInteger(parsedStaffCount) || parsedStaffCount < 0) {
      throw new ConvexError("সঠিক স্টাফ সংখ্যা দিন।");
    }

    const cleanDriverPhone = args.driverPhone?.trim() || undefined;

    const entryId = await ctx.db.insert("carEntries", {
      vehicleType: args.vehicleType,
      vehicleNumber: args.vehicleNumber.trim(),
      representativeName: args.representativeName.trim(),
      representativePhone: args.representativePhone.trim(),
      district: args.district.trim(),
      thana: args.thana.trim(),
      parkingLocation: args.parkingLocation.trim(),
      driverPhone: cleanDriverPhone,
      staffCount: parsedStaffCount,
      createdAt: Date.now(),
    });

    return { id: entryId };
  },
});

export const getParkingAreas = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("parkingAreas").collect();
  },
});

export const getFormStatus = query({
  args: {},
  handler: async (ctx) => {
    const setting = await ctx.db
      .query("formSettings")
      .withIndex("by_key", (q) => q.eq("key", "car_entry_form"))
      .unique();

    return setting ? setting.isEnabled : true;
  },
});

export const getCarEntries = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("carEntries").order("desc").collect();
  },
});