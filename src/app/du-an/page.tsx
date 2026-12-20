import type { Metadata } from "next";
import { ProjectsClient } from "@/components/ProjectsClient";

export const metadata: Metadata = {
  title: "Dự án Thực chiến & So sánh Before / After",
  description:
    "Khám phá các Case Study thiết kế Web tốc độ cao, Web Nhanh 24h–48h và chiến dịch Marketing ra đơn thực tế tại DEMITECH.",
};

export default function DuAnPage() {
  return <ProjectsClient />;
}

