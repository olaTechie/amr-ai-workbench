"use client";

import { useStore } from "@/lib/store";
import ChartCard from "@/components/ChartCard";
import PublicationTrend from "@/components/charts/PublicationTrend";
import AiTaskChart from "@/components/charts/AiTaskChart";
import MaturityChart from "@/components/charts/MaturityChart";
import PathogenChart from "@/components/charts/PathogenChart";
import PerformanceScatter from "@/components/charts/PerformanceScatter";
import DataTypeChart from "@/components/charts/DataTypeChart";
import ValidationChart from "@/components/charts/ValidationChart";
import GeoMap from "@/components/charts/GeoMap";

export default function AnalyticsPage() {
  const { studies, loading } = useStore();

  if (loading) return <div className="flex items-center justify-center min-h-[60vh] text-gray-400">Loading...</div>;

  return (
    <div className="p-6">
      <h2 className="text-lg font-bold text-navy mb-4">Analytics</h2>
      <div className="grid grid-cols-2 gap-4">
        <ChartCard title="Geographic Distribution"><GeoMap studies={studies} /></ChartCard>
        <ChartCard title="Publication Trend"><PublicationTrend studies={studies} /></ChartCard>
        <ChartCard title="AI Task Distribution"><AiTaskChart studies={studies} /></ChartCard>
        <ChartCard title="Maturity Pipeline"><MaturityChart studies={studies} /></ChartCard>
        <ChartCard title="Pathogen Frequency"><PathogenChart studies={studies} /></ChartCard>
        <ChartCard title="Performance (AUROC x Year)"><PerformanceScatter studies={studies} /></ChartCard>
        <ChartCard title="Data Type Breakdown"><DataTypeChart studies={studies} /></ChartCard>
        <ChartCard title="Validation Coverage"><ValidationChart studies={studies} /></ChartCard>
      </div>
    </div>
  );
}
