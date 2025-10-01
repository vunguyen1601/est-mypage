"use client";

import * as React from "react";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Radar } from "react-chartjs-2";

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

function toNumber(v: string): number {
  if (!v) return 0;
  const m = String(v).match(/[\d.]+/);
  return m ? parseFloat(m[0]) : 0;
}

const PREFERRED_LABELS = ["体重", "ウエスト", "下腹", "ヒップ", "太もも", "体脂肪率"] as const;

export default function RadarCard({
  mock,
  title = "エルセーヌメソッド（最新）",
}: {
  mock: any;
  title?: string;
}) {
  const table: Array<{ label: string; value: string }> = mock?.metricsLatest?.table || [];

  const byLabel: Record<string, string> = {};
  table.forEach((row) => (byLabel[row.label] = row.value));

  const picked: Array<{ label: string; value: string }> = [];
  PREFERRED_LABELS.forEach((name) => {
    if (byLabel[name] !== undefined) picked.push({ label: name, value: byLabel[name] });
  });
  if (picked.length < 6) {
    for (const row of table) {
      if (!picked.find((p) => p.label === row.label)) {
        picked.push(row);
        if (picked.length >= 6) break;
      }
    }
  }

  const labels = picked.map((r) => r.label);
  const values = picked.map((r) => toNumber(r.value));

  const data = {
    labels,
    datasets: [
      {
        label: "Latest",
        data: values,
        borderColor: "#E91E63",
        backgroundColor: "rgba(233,30,99,0.15)",
        borderWidth: 2,
        pointRadius: 0,
      },
    ],
  } as const;

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: true } },
    scales: {
      r: {
        beginAtZero: true,
        angleLines: { color: "#eee" },
        grid: { color: "#eee" },
        pointLabels: { font: { size: 12 } },
        ticks: { display: false },
      },
    },
  };

  return (
    <div className="border border-[#E91E63]">
      <div className="bg-[#E91E63] text-white px-4 py-2 text-sm font-semibold">{title}</div>
      <div className="p-4" style={{ height: 260 }}>
        <Radar data={data} options={options} />
      </div>
    </div>
  );
}
