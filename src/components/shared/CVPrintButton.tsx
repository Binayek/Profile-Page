"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CVPrintButton() {
  return (
    <Button type="button" onClick={() => window.print()}>
      <Printer aria-hidden="true" className="mr-2 h-4 w-4" />
      Download PDF
    </Button>
  );
}
