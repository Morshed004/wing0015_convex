/* eslint-disable react/no-children-prop */
"use client";

import { useEffect, useState } from "react";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { toast } from "sonner";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  RiCheckLine,
  RiExpandUpDownLine,
  RiCarLine,
  RiBusLine,
  RiLoader4Line,
  RiAlertLine,
} from "@remixicon/react";
import { cn } from "@/lib/utils";

import { bangladeshDistrictsData } from "@/lib/district-data";

interface ParkingArea {
  id: string;
  area_name: string;
}

const carEntrySchema = z.object({
  vehicleType: z.enum(["বাস", "মাইক্রোবাস"]),
  vehicleNumber: z
    .string()
    .min(6, "গাড়ীর নাম্বার সর্বনিম্ন ৬টি হবে")
    .max(6, "গাড়ীর নাম্বার সর্বোচ্চ ৬টি হবে")
    .regex(/^[0-9]+$/, "শুধুমাত্র ইংরেজি সংখ্যা টাইপ করুন"),
  representativeName: z.string().min(1, "প্রতিনিধির নাম আবশ্যক"),
  representativePhone: z
    .string()
    .length(11, "১১ ডিজিটের সঠিক মোবাইল নম্বর দিন (ইংরেজি সংখ্যায়)")
    .regex(
      /^01[3-9][0-9]{8}$/,
      "সঠিক ইংরেজি ফোন নম্বর দিন (যেমন: 01712345678)"
    ),
  district: z.string().min(1, "জেলা নির্বাচন করুন"),
  thana: z.string().min(1, "থানা নির্বাচন করুন"),
  parkingLocation: z.string().min(1, "পার্কিংয়ের স্থান নির্বাচন করুন"),
  driverPhone: z
    .string()
    .regex(/^01[3-9][0-9]{8}$/, "১১ ডিজিটের সঠিক ইংরেজি নম্বর দিন")
    .or(z.literal("")),
  staffCount: z
    .string()
    .min(1, "স্টাফ সংখ্যা আবশ্যক")
    .regex(/^[0-9]+$/, "শুধুমাত্র ইংরেজি সংখ্যা ব্যবহার করুন"),
});

function getErrorMessage(error: unknown): string {
  if (!error) return "";
  if (typeof error === "string") return error;
  if (
    typeof error === "object" &&
    "message" in error &&
    typeof (error as { message?: unknown }).message === "string"
  ) {
    return (error as { message: string }).message;
  }
  return String(error);
}

export default function Page() {
  const [openDistrict, setOpenDistrict] = useState(false);
  const [openThana, setOpenThana] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFormEnabled, setIsFormEnabled] = useState(true);
  const [parkingAreas, setParkingAreas] = useState<ParkingArea[]>([]);

  useEffect(() => {
    let isMounted = true;
    async function loadInitialData() {
      try {
        const res = await fetch("/api/parking-areas");
        if (!res.ok) return;
        const data = await res.json();
        if (isMounted && Array.isArray(data?.areas)) {
          setParkingAreas(data.areas);
        }
        if (isMounted && typeof data?.isFormEnabled === "boolean") {
          setIsFormEnabled(data.isFormEnabled);
        }
      } catch {
        // Keep defaults if endpoint is not yet wired
      }
    }
    loadInitialData();
    return () => {
      isMounted = false;
    };
  }, []);

  const form = useForm({
    defaultValues: {
      vehicleType: "বাস" as "বাস" | "মাইক্রোবাস",
      vehicleNumber: "",
      representativeName: "",
      representativePhone: "",
      district: "",
      thana: "",
      parkingLocation: "",
      driverPhone: "",
      staffCount: "",
    },
    validators: {
      onSubmit: carEntrySchema,
    },
    onSubmit: async ({ value }) => {
      setIsSubmitting(true);
      try {
        const response = await fetch("/api/car-entries", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(value),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "কিছু একটা সমস্যা হয়েছে!");
        }

        if (result.data) {
          // Convex Logic to add the data
        }

        toast.success("গাড়ি এন্ট্রি সফলভাবে সংরক্ষণ করা হয়েছে!");
        form.reset();
      } catch (error: unknown) {
        const message =
          error instanceof Error
            ? error.message
            : "সার্ভারে সমস্যা হয়েছে। আবার চেষ্টা করুন।";
        toast.error(message);
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  if (!isFormEnabled) {
    return (
      <main className="min-h-screen w-full flex items-center justify-center p-4 bg-background">
        <Card className="w-full max-w-md shadow-lg border-border bg-card text-center p-6 space-y-4">
          <div className="flex justify-center">
            <RiAlertLine className="w-12 h-12 text-amber-500" />
          </div>
          <h2 className="text-xl font-bold">এন্ট্রি ফর্মটি বর্তমানে বন্ধ রয়েছে</h2>
          <p className="text-sm text-muted-foreground">
            এডমিন কর্তৃক ফর্ম সার্ভিসটি সাময়িকভাবে বন্ধ রাখা হয়েছে। অনুগ্রহ করে পরবর্তীতে চেষ্টা করুন।
          </p>
        </Card>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-2xl">
        <Card className="shadow-lg border-slate-200">
          <CardHeader className="border-b rounded-t-lg">
            <CardTitle className="text-2xl font-bold text-center flex items-center justify-center gap-2">
              <RiCarLine className="w-6 h-6 text-primary" />
              গাড়ি এন্ট্রি ফর্ম
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                void form.handleSubmit();
              }}
              className="space-y-4"
            >
              {/* Vehicle Type Selection */}
              <form.Field
                name="vehicleType"
                children={(field) => (
                  <div className="space-y-1.5">
                    <Label>গাড়ির ধরন *</Label>
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        type="button"
                        variant={
                          field.state.value === "বাস" ? "default" : "outline"
                        }
                        className="w-full justify-center gap-2 font-medium"
                        onClick={() => field.handleChange("বাস")}
                      >
                        <RiBusLine className="w-4 h-4" />
                        বাস
                      </Button>
                      <Button
                        type="button"
                        variant={
                          field.state.value === "মাইক্রোবাস"
                            ? "default"
                            : "outline"
                        }
                        className="w-full justify-center gap-2 font-medium"
                        onClick={() => field.handleChange("মাইক্রোবাস")}
                      >
                        <RiCarLine className="w-4 h-4" />
                        মাইক্রোবাস
                      </Button>
                    </div>
                    {field.state.meta.errors.length > 0 && (
                      <p className="text-sm text-red-500">
                        {getErrorMessage(field.state.meta.errors[0])}
                      </p>
                    )}
                  </div>
                )}
              />

              {/* Vehicle Number */}
              <form.Field
                name="vehicleNumber"
                children={(field) => (
                  <div className="space-y-1.5">
                    <Label htmlFor={field.name}>
                      গাড়ির নম্বর (ইংরেজি সংখ্যা) *
                    </Label>
                    <Input
                      id={field.name}
                      placeholder="যেমন: 123456"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => {
                        const val = e.target.value.replace(/[^0-9]/g, "");
                        field.handleChange(val);
                      }}
                    />
                    {field.state.meta.errors.length > 0 && (
                      <p className="text-sm text-red-500">
                        {getErrorMessage(field.state.meta.errors[0])}
                      </p>
                    )}
                  </div>
                )}
              />

              {/* Representative Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <form.Field
                  name="representativeName"
                  children={(field) => (
                    <div className="space-y-1.5">
                      <Label htmlFor={field.name}>প্রতিনিধির নাম *</Label>
                      <Input
                        id={field.name}
                        placeholder="নাম লিখুন"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                      />
                      {field.state.meta.errors.length > 0 && (
                        <p className="text-sm text-red-500">
                          {getErrorMessage(field.state.meta.errors[0])}
                        </p>
                      )}
                    </div>
                  )}
                />

                <form.Field
                  name="representativePhone"
                  children={(field) => (
                    <div className="space-y-1.5">
                      <Label htmlFor={field.name}>
                        প্রতিনিধির মোবাইল নম্বর *
                      </Label>
                      <Input
                        id={field.name}
                        placeholder="017XXXXXXXX"
                        maxLength={11}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => {
                          const val = e.target.value.replace(/[^0-9]/g, "");
                          field.handleChange(val);
                        }}
                      />
                      {field.state.meta.errors.length > 0 && (
                        <p className="text-sm text-red-500">
                          {getErrorMessage(field.state.meta.errors[0])}
                        </p>
                      )}
                    </div>
                  )}
                />
              </div>

              {/* District & Thana Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <form.Field
                  name="district"
                  children={(field) => (
                    <div className="space-y-1.5 flex flex-col">
                      <Label>জেলা নির্বাচন করুন *</Label>
                      <Popover
                        open={openDistrict}
                        onOpenChange={setOpenDistrict}
                      >
                        <PopoverTrigger asChild>
                          <Button
                            type="button"
                            variant="outline"
                            role="combobox"
                            aria-expanded={openDistrict}
                            className={cn(
                              "w-full justify-between font-normal",
                              !field.state.value && "text-muted-foreground"
                            )}
                          >
                            {field.state.value
                              ? bangladeshDistrictsData.find(
                                  (d) => d.name === field.state.value
                                )?.name
                              : "জেলা খুঁজুন..."}
                            <RiExpandUpDownLine className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-64 p-0">
                          <Command>
                            <CommandInput placeholder="জেলা খুঁজুন..." />
                            <CommandList>
                              <CommandEmpty>
                                কোন জেলা পাওয়া যায়নি।
                              </CommandEmpty>
                              <CommandGroup>
                                {bangladeshDistrictsData.map((d) => (
                                  <CommandItem
                                    key={d.id}
                                    value={d.name}
                                    onSelect={() => {
                                      field.handleChange(d.name);
                                      form.setFieldValue("thana", "");
                                      setOpenDistrict(false);
                                    }}
                                  >
                                    <RiCheckLine
                                      className={cn(
                                        "mr-2 h-4 w-4",
                                        d.name === field.state.value
                                          ? "opacity-100"
                                          : "opacity-0"
                                      )}
                                    />
                                    {d.name}
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </CommandList>
                          </Command>
                        </PopoverContent>
                      </Popover>
                      {field.state.meta.errors.length > 0 && (
                        <p className="text-sm text-red-500">
                          {getErrorMessage(field.state.meta.errors[0])}
                        </p>
                      )}
                    </div>
                  )}
                />

                <form.Subscribe
                  selector={(state) => state.values.district}
                  children={(selectedDistrictName) => (
                    <form.Field
                      name="thana"
                      children={(field) => {
                        const selectedDistrictObj = bangladeshDistrictsData.find(
                          (d) => d.name === selectedDistrictName
                        );
                        const thanaOptions = selectedDistrictObj
                          ? selectedDistrictObj.thanas
                          : [];

                        return (
                          <div className="space-y-1.5 flex flex-col">
                            <Label>থানা নির্বাচন করুন *</Label>
                            <Popover
                              open={openThana}
                              onOpenChange={setOpenThana}
                            >
                              <PopoverTrigger asChild>
                                <Button
                                  type="button"
                                  variant="outline"
                                  role="combobox"
                                  aria-expanded={openThana}
                                  disabled={!selectedDistrictName}
                                  className={cn(
                                    "w-full justify-between font-normal",
                                    !field.state.value &&
                                      "text-muted-foreground"
                                  )}
                                >
                                  {field.state.value
                                    ? field.state.value
                                    : selectedDistrictName
                                    ? "থানা খুঁজুন..."
                                    : "প্রথমে জেলা নির্বাচন করুন"}
                                  <RiExpandUpDownLine className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-64 p-0">
                                <Command>
                                  <CommandInput placeholder="থানা খুঁজুন..." />
                                  <CommandList>
                                    <CommandEmpty>
                                      কোন থানা পাওয়া যায়নি।
                                    </CommandEmpty>
                                    <CommandGroup>
                                      {thanaOptions.map((thanaName) => (
                                        <CommandItem
                                          key={thanaName}
                                          value={thanaName}
                                          onSelect={() => {
                                            field.handleChange(thanaName);
                                            setOpenThana(false);
                                          }}
                                        >
                                          <RiCheckLine
                                            className={cn(
                                              "mr-2 h-4 w-4",
                                              thanaName === field.state.value
                                                ? "opacity-100"
                                                : "opacity-0"
                                            )}
                                          />
                                          {thanaName}
                                        </CommandItem>
                                      ))}
                                    </CommandGroup>
                                  </CommandList>
                                </Command>
                              </PopoverContent>
                            </Popover>
                            {field.state.meta.errors.length > 0 && (
                              <p className="text-sm text-red-500">
                                {getErrorMessage(field.state.meta.errors[0])}
                              </p>
                            )}
                          </div>
                        );
                      }}
                    />
                  )}
                />
              </div>

              {/* Parking Location Select */}
              <form.Field
                name="parkingLocation"
                children={(field) => (
                  <div className="space-y-1.5">
                    <Label>পার্কিংয়ের স্থান নির্বাচন করুন *</Label>
                    <Select
                      value={field.state.value}
                      onValueChange={(val) => field.handleChange(val)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="স্থান সিলেক্ট করুন" />
                      </SelectTrigger>
                      <SelectContent>
                        {parkingAreas.map((area) => (
                          <SelectItem key={area.id} value={area.area_name}>
                            {area.area_name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {field.state.meta.errors.length > 0 && (
                      <p className="text-sm text-red-500">
                        {getErrorMessage(field.state.meta.errors[0])}
                      </p>
                    )}
                  </div>
                )}
              />

              {/* Driver Phone & Staff Count */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <form.Field
                  name="driverPhone"
                  children={(field) => (
                    <div className="space-y-1.5">
                      <Label htmlFor={field.name}>
                        ড্রাইভারের নম্বর{" "}
                        <span className="text-slate-400 text-xs">(ঐচ্ছিক)</span>
                      </Label>
                      <Input
                        id={field.name}
                        placeholder="017XXXXXXXX"
                        maxLength={11}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => {
                          const val = e.target.value.replace(/[^0-9]/g, "");
                          field.handleChange(val);
                        }}
                      />
                      {field.state.meta.errors.length > 0 && (
                        <p className="text-sm text-red-500">
                          {getErrorMessage(field.state.meta.errors[0])}
                        </p>
                      )}
                    </div>
                  )}
                />

                <form.Field
                  name="staffCount"
                  children={(field) => (
                    <div className="space-y-1.5">
                      <Label htmlFor={field.name}>স্টাফ কত জন *</Label>
                      <Input
                        id={field.name}
                        placeholder="0"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => {
                          const val = e.target.value.replace(/[^0-9]/g, "");
                          field.handleChange(val);
                        }}
                      />
                      {field.state.meta.errors.length > 0 && (
                        <p className="text-sm text-red-500">
                          {getErrorMessage(field.state.meta.errors[0])}
                        </p>
                      )}
                    </div>
                  )}
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 font-semibold flex items-center justify-center gap-2"
              >
                {isSubmitting && (
                  <RiLoader4Line className="w-4 h-4 animate-spin" />
                )}
                {isSubmitting ? "সংরক্ষণ করা হচ্ছে..." : "এন্ট্রি সংরক্ষণ করুন"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}