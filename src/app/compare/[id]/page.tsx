import CompareView from "@/components/CompareView";
import fs from "fs";
import path from "path";

interface Study {
  study_id: number;
}

export function generateStaticParams() {
  const filePath = path.join(process.cwd(), "public", "data", "amr_ai_coded.json");
  const data: Study[] = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  return data.map((s) => ({ id: String(s.study_id) }));
}

export default function ComparePage() {
  return <CompareView />;
}
