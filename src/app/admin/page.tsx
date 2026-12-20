import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { isAdminAuthenticated } from "@/lib/auth";
import { AdminClient } from "@/components/AdminClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin CMS & SEO Content Studio",
  robots: { index: false, follow: false },
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const isAuthenticated = await isAdminAuthenticated();
  const settings = await getSiteSettings();

  if (!isAuthenticated) {
    return (
      <AdminClient
        initialAuthenticated={false}
        initialSettings={settings}
        initialLeads={[]}
        initialPosts={[]}
        initialTab={tab}
      />
    );
  }

  const [leads, posts] = await Promise.all([
    prisma.lead.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  const serializedLeads = leads.map((l) => ({
    ...l,
    createdAt: l.createdAt.toISOString(),
  }));

  return (
    <AdminClient
      initialAuthenticated={true}
      initialSettings={settings}
      initialLeads={serializedLeads}
      initialPosts={posts}
      initialTab={tab}
    />
  );
}
