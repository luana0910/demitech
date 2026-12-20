import type { Metadata } from "next";
import { Animation3DStudio } from "@/components/Animation3DStudio";

export const metadata: Metadata = {
  title: "Kho Animation 3D & Phối Button UI Tương Tác",
  description:
    "Khám phá kho lưu trữ hiệu ứng 3D WebGL đa mẫu mã kèm thư viện phối Button chuẩn chuyển đổi tại DEMITECH.",
};

export default function Kho3DPage() {
  return <Animation3DStudio />;
}

