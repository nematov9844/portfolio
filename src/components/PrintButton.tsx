"use client";
import { Printer } from "lucide-react";
export function PrintButton({ label }: { label: string }) {
  return <button onClick={() => window.print()} className="btn btn-accent"><Printer size={16} />{label}</button>;
}
