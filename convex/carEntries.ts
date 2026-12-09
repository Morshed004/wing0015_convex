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
    // ১. ফর্ম বন্ধ থাকলে সেভ হতে দেবে না
    const setting = await ctx.db.query("formSettings").first();

    if (setting && !setting.isEnabled) {
      throw new ConvexError("এন্ট্রি ফর্মটি বর্তমানে বন্ধ রয়েছে।");
    }

    // ২. একই গাড়ির নম্বর আগে থেকে এন্ট্রি করা আছে কি না চেক করা
    const cleanVehicleNumber = args.vehicleNumber.trim();
    const existingVehicle = await ctx.db
      .query("carEntries")
      .withIndex("by_vehicle_number", (q) =>
        q.eq("vehicleNumber", cleanVehicleNumber)
      )
      .first();

    if (existingVehicle) {
      throw new ConvexError(
        `এই গাড়ির নম্বরটি (${cleanVehicleNumber}) ইতিমধ্যে এন্ট্রি করা হয়েছে!`
      );
    }

    // ৩. স্টাফ সংখ্যা ভ্যালিডেশন
    const parsedStaffCount = Number(args.staffCount);
    if (!Number.isInteger(parsedStaffCount) || parsedStaffCount < 0) {
      throw new ConvexError("সঠিক স্টাফ সংখ্যা দিন।");
    }

    const cleanDriverPhone = args.driverPhone?.trim() || undefined;

    // ৪. ডাটা সেভ করা
    const entryId = await ctx.db.insert("carEntries", {
      vehicleType: args.vehicleType,
      vehicleNumber: cleanVehicleNumber,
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
    const setting = await ctx.db.query("formSettings").first();
    return setting ? setting.isEnabled : true;
  },
});

export const getCarEntries = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("carEntries").order("desc").collect();
  },
});