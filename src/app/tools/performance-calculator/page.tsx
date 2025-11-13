import ProductTable from "@/components/ProductTable";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "성과 계산기 - 마케팅 도구",
  description: "광고 성과를 계산하고 비교하는 도구",
};

export default function PerformanceCalculatorPage() {
  return (
    <div className="min-h-screen py-8">
      <ProductTable />
    </div>
  );
}

