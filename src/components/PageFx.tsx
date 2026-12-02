"use client";
import { useEffect } from "react";
import { initPage } from "@/lib/page-fx";

export default function PageFx() {
  useEffect(() => initPage(), []);
  return null;
}
