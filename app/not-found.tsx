import Link from "next/link";
import { RiFileSearchLine, RiHome4Line } from "@remixicon/react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function NotFound() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center p-4 bg-background text-foreground">
      <Card className="group w-full max-w-md bg-card border-border shadow-sm text-center">
        <CardHeader className="space-y-3 pb-2">
          {/* Badge / Icon Wrapper */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-transform duration-200 group-hover:scale-105">
            <RiFileSearchLine className="h-8 w-8 text-primary" />
          </div>

          <p className="text-4xl font-extrabold tracking-tight text-primary">
            404
          </p>

          <CardTitle className="text-2xl font-bold tracking-tight">
            Page Not Found
          </CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-muted-foreground">
            Sorry, we couldn&apos;t find the page you were looking for. The link might be broken, or the page may have been moved.
          </p>
        </CardContent>

        <CardFooter className="flex flex-col sm:flex-row gap-2 pt-2 items-center justify-center">
          {/* Go to Dashboard/Home Button */}
          <Button
            asChild
            variant="default"
            className="w-full sm:w-1/2 gap-2 font-semibold"
          >
            <Link href="/">
              <RiHome4Line className="h-4 w-4" />
              Return Home
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}