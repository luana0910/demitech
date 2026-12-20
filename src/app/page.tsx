import React from "react";
import { getSiteSettings } from "@/lib/settings";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const settings = await getSiteSettings();
  return <HomeClient settings={settings} />;
}

