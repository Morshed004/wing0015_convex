"use client";

import { useMemo, useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  RiSearchLine,
  RiFilterOffLine,
  RiFilter3Line,
  RiCarLine,
  RiArrowDownSLine,
  RiArrowUpSLine,
  RiPhoneLine,
  RiMapPinLine,
  RiUserLine,
  RiGroupLine,
  RiLoader4Line,
} from "@remixicon/react";

export default function EntryDataPage() {
  const [showFilters, setShowFilters] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedParking, setSelectedParking] = useState<string>("all");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("all");
  const [selectedThana, setSelectedThana] = useState<string>("all");

  const entriesData = useQuery(api.carEntries.getCarEntries);

  const entries = useMemo(() => {
    return (entriesData ?? []).map((item) => ({
      id: item._id,
      vehicleType: item.vehicleType,
      vehicleNumber: item.vehicleNumber,
      representativeName: item.representativeName,
      representativePhone: item.representativePhone,
      district: item.district,
      thana: item.thana,
      parkingLocation: item.parkingLocation,
      driverPhone: item.driverPhone ?? "",
      staffCount: item.staffCount,
    }));
  }, [entriesData]);

  const uniqueParkingLocations = useMemo(() => {
    const set = new Set<string>();
    for (const item of entries) {
      if (item.parkingLocation) set.add(item.parkingLocation);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, "bn"));
  }, [entries]);

  const uniqueDistricts = useMemo(() => {
    const set = new Set<string>();
    for (const item of entries) {
      if (item.district) set.add(item.district);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, "bn"));
  }, [entries]);

  const uniqueThanas = useMemo(() => {
    const set = new Set<string>();
    for (const item of entries) {
      if (selectedDistrict !== "all" && item.district !== selectedDistrict) {
        continue;
      }
      if (item.thana) set.add(item.thana);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, "bn"));
  }, [entries, selectedDistrict]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((item) => {
      if (selectedParking !== "all" && item.parkingLocation !== selectedParking) {
        return false;
      }
      if (selectedDistrict !== "all" && item.district !== selectedDistrict) {
        return false;
      }
      if (selectedThana !== "all" && item.thana !== selectedThana) {
        return false;
      }
      if (!q) return true;

      return (
        item.vehicleNumber.toLowerCase().includes(q) ||
        item.representativeName.toLowerCase().includes(q) ||
        item.representativePhone.toLowerCase().includes(q) ||
        item.district.toLowerCase().includes(q) ||
        item.thana.toLowerCase().includes(q) ||
        item.parkingLocation.toLowerCase().includes(q) ||
        item.driverPhone.toLowerCase().includes(q)
      );
    });
  }, [entries, searchQuery, selectedParking, selectedDistrict, selectedThana]);

  const activeFiltersCount = [
    selectedParking !== "all",
    selectedDistrict !== "all",
    selectedThana !== "all",
  ].filter(Boolean).length;

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedParking("all");
    setSelectedDistrict("all");
    setSelectedThana("all");
  };

  if (entriesData === undefined) {
    return (
      <main className="min-h-screen w-full bg-background text-foreground flex items-center justify-center p-4">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <RiLoader4Line className="w-8 h-8 animate-spin text-primary" />
          <p className="text-sm">এন্ট্রি তথ্য লোড হচ্ছে...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full bg-background text-foreground p-3 sm:p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <Card className="shadow-sm border-border bg-card">
          <CardHeader className="border-b border-border pb-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <CardTitle className="text-xl md:text-2xl font-bold flex items-center gap-2 text-foreground">
                <RiCarLine className="w-6 h-6 text-primary" />
                গাড়ি এন্ট্রি তালিকা ({filteredEntries.length})
              </CardTitle>

              <div className="flex flex-col sm:flex-row items-center gap-2 w-full md:w-auto">
                <div className="relative w-full sm:w-72">
                  <RiSearchLine className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="গাড়ির নম্বর বা নাম..."
                    className="pl-9 bg-background text-foreground border-input w-full"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <Button
                  variant={showFilters ? "secondary" : "outline"}
                  onClick={() => setShowFilters(!showFilters)}
                  className="gap-2 w-full sm:w-auto border-border"
                >
                  <RiFilter3Line className="w-4 h-4" />
                  <span>ফিল্টার</span>
                  {activeFiltersCount > 0 && (
                    <Badge variant="default" className="ml-1 px-1.5 py-0.5 text-xs rounded-full">
                      {activeFiltersCount}
                    </Badge>
                  )}
                  {showFilters ? (
                    <RiArrowUpSLine className="w-4 h-4 ml-1" />
                  ) : (
                    <RiArrowDownSLine className="w-4 h-4 ml-1" />
                  )}
                </Button>
              </div>
            </div>
          </CardHeader>

          {showFilters && (
            <CardContent className="pt-4 pb-6 border-b border-border bg-muted/30">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">পার্কিং এরিয়া</label>
                  <Select value={selectedParking} onValueChange={setSelectedParking}>
                    <SelectTrigger>
                      <SelectValue placeholder="সব পার্কিং" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">সব পার্কিং এরিয়া</SelectItem>
                      {uniqueParkingLocations.map((loc) => (
                        <SelectItem key={loc} value={loc}>
                          {loc}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">জেলা</label>
                  <Select
                    value={selectedDistrict}
                    onValueChange={(val) => {
                      setSelectedDistrict(val);
                      setSelectedThana("all");
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="সব জেলা" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">সব জেলা</SelectItem>
                      {uniqueDistricts.map((dis) => (
                        <SelectItem key={dis} value={dis}>
                          {dis}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">থানা</label>
                  <Select value={selectedThana} onValueChange={setSelectedThana}>
                    <SelectTrigger>
                      <SelectValue placeholder="সব থানা" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">সব থানা</SelectItem>
                      {uniqueThanas.map((tha) => (
                        <SelectItem key={tha} value={tha}>
                          {tha}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button
                    variant="ghost"
                    onClick={resetFilters}
                    className="w-full gap-2 border border-dashed border-border"
                  >
                    <RiFilterOffLine className="w-4 h-4" /> রিসেট করুন
                  </Button>
                </div>
              </div>
            </CardContent>
          )}
        </Card>

        {filteredEntries.length === 0 ? (
          <Card className="p-8 text-center text-muted-foreground border-border bg-card">
            কোন এন্ট্রি তথ্য পাওয়া যায়নি।
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-4">
              {filteredEntries.map((item) => (
                <Card
                  key={item.id}
                  className="border-border bg-card shadow-sm hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-center justify-between border-b border-border pb-2">
                      <Badge className="font-semibold">{item.vehicleType}</Badge>
                      <span className="text-lg font-bold tracking-wide text-primary">
                        {item.vehicleNumber}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <RiUserLine className="w-4 h-4 shrink-0" />
                        <span className="font-medium text-foreground">{item.representativeName}</span>
                        <span className="text-xs">({item.representativePhone})</span>
                      </div>

                      <div className="flex items-center gap-2 text-muted-foreground">
                        <RiMapPinLine className="w-4 h-4 shrink-0" />
                        <span>
                          {item.thana}, {item.district}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <Badge variant="secondary" className="text-xs">
                          পার্কিং: {item.parkingLocation}
                        </Badge>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <RiGroupLine className="w-3.5 h-3.5" />
                          <span>স্টাফ: {item.staffCount} জন</span>
                        </div>
                      </div>

                      {item.driverPhone && (
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground pt-1 border-t border-border">
                          <RiPhoneLine className="w-3.5 h-3.5" />
                          <span>ড্রাইভার: {item.driverPhone}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="hidden lg:block">
              <Card className="shadow-sm border-border bg-card overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead>গাড়ির ধরন</TableHead>
                      <TableHead>গাড়ির নম্বর</TableHead>
                      <TableHead>প্রতিনিধির নাম ও ফোন</TableHead>
                      <TableHead>জেলা ও থানা</TableHead>
                      <TableHead>পার্কিং স্থান</TableHead>
                      <TableHead>ড্রাইভার ফোন</TableHead>
                      <TableHead className="text-center">স্টাফ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredEntries.map((item) => (
                      <TableRow key={item.id} className="border-b border-border">
                        <TableCell>
                          <Badge>{item.vehicleType}</Badge>
                        </TableCell>
                        <TableCell className="font-medium">{item.vehicleNumber}</TableCell>
                        <TableCell>
                          {item.representativeName} ({item.representativePhone})
                        </TableCell>
                        <TableCell>
                          {item.district}, {item.thana}
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{item.parkingLocation}</Badge>
                        </TableCell>
                        <TableCell>{item.driverPhone || "-"}</TableCell>
                        <TableCell className="text-center">{item.staffCount} জন</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </div>
          </>
        )}
      </div>
    </main>
  );
}