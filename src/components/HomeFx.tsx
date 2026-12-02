"use client";
import { useEffect } from "react";
import { initHome } from "@/lib/home-fx";

export default function HomeFx() {
  useEffect(() => initHome(), []);
  return null;
}
