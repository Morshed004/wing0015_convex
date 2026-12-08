"use client";

import { useMemo, useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import {
  RiBarChartBoxLine,
  RiBusLine,
  RiCarLine,
  RiCheckLine,
  RiCheckboxCircleLine,
  RiFileCopyLine,
  RiMapPinLine,
  RiSearchLine,
  RiGroupLine,
  RiLoader4Line,
} from "@remixicon/react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [copied, setCopied] = useState(false);

  const entries = useQuery(api.carEntries.getCarEntries);

  const { stats, districtStats, thanaStats } = useMemo(() => {
    const list = entries ?? [];

    let totalBuses = 0;
    let totalMicrobuses = 0;
    let totalStaff = 0;

    const districtMap = new Map<
      string,
      { district: string; bus: number; microbus: number; total: number }
    >();

    const thanaMap = new Map<
      string,
      { thana: string; district: string; bus: number; microbus: number; total: number }
    >();

    for (const item of list) {
      const isBus = item.vehicleType === "বাস";
      const isMicrobus = item.vehicleType === "মাইক্রোবাস";
      const staffNum = Number(item.staffCount) || 0;

      if (isBus) totalBuses += 1;
      if (isMicrobus) totalMicrobuses += 1;
      totalStaff += staffNum;

      const districtKey = item.district || "অজানা জেলা";
      const currentDistrict = districtMap.get(districtKey) ?? {
        district: districtKey,
        bus: 0,
        microbus: 0,
        total: 0,
      };
      if (isBus) currentDistrict.bus += 1;
      if (isMicrobus) currentDistrict.microbus += 1;
      currentDistrict.total += 1;
      districtMap.set(districtKey, currentDistrict);

      const thanaKey = `${districtKey}__${item.thana || "অজানা থানা"}`;
      const currentThana = thanaMap.get(thanaKey) ?? {
        thana: item.thana || "অজানা থানা",
        district: districtKey,
        bus: 0,
        microbus: 0,
        total: 0,
      };
      if (isBus) currentThana.bus += 1;
      if (isMicrobus) currentThana.microbus += 1;
      currentThana.total += 1;
      thanaMap.set(thanaKey, currentThana);
    }

    const sortedDistricts = Array.from(districtMap.values()).sort(
      (a, b) => b.total - a.total || a.district.localeCompare(b.district, "bn")
    );

    const sortedThanas = Array.from(thanaMap.values()).sort(
      (a, b) => b.total - a.total || a.thana.localeCompare(b.thana, "bn")
    );

    return {
      stats: {
        totalVehicles: list.length,
        totalBuses,
        totalMicrobuses,
        totalStaff,
      },
      districtStats: sortedDistricts,
      thanaStats: sortedThanas,
    };
  }, [entries]);

  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredDistrictStats = useMemo(() => {
    if (!normalizedSearch) return districtStats;
    return districtStats.filter((d) =>
      d.district.toLowerCase().includes(normalizedSearch)
    );
  }, [districtStats, normalizedSearch]);

  const filteredThanaStats = useMemo(() => {
    if (!normalizedSearch) return thanaStats;
    return thanaStats.filter(
      (t) =>
        t.thana.toLowerCase().includes(normalizedSearch) ||
        t.district.toLowerCase().includes(normalizedSearch)
    );
  }, [thanaStats, normalizedSearch]);

  const handleCopyReport = async () => {
    let report = `*Vehicle Tracking Report*\n`;
    report += `তারিখ: ${new Date().toLocaleDateString("bn-BD")}\n\n`;

    report += `*সর্বমোট তথ্য (Overall Stats):*\n`;
    report += `• মোট যানবাহন: *${stats.totalVehicles} টি*\n`;
    report += `• মোট বাস: *${stats.totalBuses} টি*\n`;
    report += `• মোট মাইক্রোবাস: *${stats.totalMicrobuses} টি*\n`;
    report += `• মোট স্টাফ: *${stats.totalStaff} জন*\n\n`;

    report += `*জেলা ভিত্তিক সংক্ষিপ্ত বিবরণ:* \n`;
    districtStats.forEach((d) => {
      report += `• *${d.district}:* মোট *${d.total}* টি (বাস: ${d.bus}, মাইক্রোবাস: ${d.microbus})\n`;
    });

    report += `\n*থানা ভিত্তিক বিবরণ:*\n`;
    thanaStats.forEach((t) => {
      report += `• *${t.thana} (${t.district}):* বাস: ${t.bus} টি | মাইক্রোবাস: ${t.microbus} টি | মোট: *${t.total}* টি\n`;
    });

    try {
      await navigator.clipboard.writeText(report);
      setCopied(true);
      toast.success("রিপোর্ট কপি হয়েছে (WhatsApp ফরম্যাটে)!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("কপি করতে সমস্যা হয়েছে!");
    }
  };

  if (entries === undefined) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <RiLoader4Line className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm">ড্যাশবোর্ড লোড হচ্ছে...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground py-4 md:py-8 space-y-8 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">গাড়ি ট্র্যাকিং ড্যাশবোর্ড</h1>
          <p className="text-muted-foreground text-sm mt-1">
            আগত বাস, মাইক্রোবাস ও জেলা-থানা ভিত্তিক সার্বিক পরিসংখ্যান
          </p>
        </div>

        <Button
          onClick={handleCopyReport}
          variant="outline"
          className="flex items-center gap-2 border-border shadow-sm font-medium hover:bg-accent"
        >
          {copied ? (
            <>
              <RiCheckLine className="h-4 w-4 text-emerald-500" />
              <span>কপি হয়েছে</span>
            </>
          ) : (
            <>
              <RiFileCopyLine className="h-4 w-4" />
              <span>রিপোর্ট কপি করুন</span>
            </>
          )}
        </Button>
      </div>

      {/* Summary statistics cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">সর্বমোট গাড়ি</CardTitle>
            <RiCheckboxCircleLine className="h-8 w-8 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{stats.totalVehicles} টি</div>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">মোট বাস</CardTitle>
            <RiBusLine className="h-8 w-8 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{stats.totalBuses} টি</div>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">মোট মাইক্রোবাস</CardTitle>
            <RiCarLine className="h-8 w-8 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{stats.totalMicrobuses} টি</div>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">মোট স্টাফ সংখ্যা</CardTitle>
            <RiGroupLine className="h-8 w-8 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalStaff} জন</div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed stats tables */}
      <Tabs defaultValue="district" className="w-full space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <TabsList className="grid grid-cols-2 w-full sm:w-75">
            <TabsTrigger value="district">জেলা ভিত্তিক</TabsTrigger>
            <TabsTrigger value="thana">থানা ভিত্তিক</TabsTrigger>
          </TabsList>
          <div className="relative w-full sm:w-64">
            <RiSearchLine className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="জেলা বা থানা খুঁজুন..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>

        <TabsContent value="district">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <RiMapPinLine className="h-5 w-5 text-primary" />
                জেলা অনুযায়ী যানবাহনের সামারি
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>জেলার নাম</TableHead>
                    <TableHead className="text-center">বাস সংখ্যা</TableHead>
                    <TableHead className="text-center">মাইক্রোবাস সংখ্যা</TableHead>
                    <TableHead className="text-right">মোট যানবাহন</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDistrictStats.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center h-24 text-muted-foreground">
                        কোন তথ্য পাওয়া যায়নি
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredDistrictStats.map((row) => (
                      <TableRow key={row.district}>
                        <TableCell className="font-medium">{row.district}</TableCell>
                        <TableCell className="text-center">
                          <Badge>{row.bus} টি</Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge variant="secondary">{row.microbus} টি</Badge>
                        </TableCell>
                        <TableCell className="text-right font-semibold">{row.total} টি</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="thana">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <RiBarChartBoxLine className="h-5 w-5 text-primary" />
                থানা অনুযায়ী যানবাহনের বিস্তারিত সামারি
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>থানা</TableHead>
                    <TableHead>জেলা</TableHead>
                    <TableHead className="text-center">বাস</TableHead>
                    <TableHead className="text-center">মাইক্রোবাস</TableHead>
                    <TableHead className="text-right">মোট</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredThanaStats.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">
                        কোন ডাটা পাওয়া যায়নি
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredThanaStats.map((row) => (
                      <TableRow key={`${row.district}-${row.thana}`}>
                        <TableCell className="font-medium">{row.thana}</TableCell>
                        <TableCell className="text-muted-foreground">{row.district}</TableCell>
                        <TableCell className="text-center">{row.bus}</TableCell>
                        <TableCell className="text-center">{row.microbus}</TableCell>
                        <TableCell className="text-right font-semibold">{row.total} টি</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}