import { useState } from "react";
import { Header } from "@/components/header/Header";
import { BottomNav } from "@/components/nav/BottomNav";
import { AppData } from "@/data/appData";
import RadarCard from "@/components/RadarCard";

const BANNER_IMG = "https://bizweb.dktcdn.net/thumb/grande/100/492/521/themes/917689/assets/slider_1.jpg?1753858437952";

const MEASUREMENT_DATA = [
  { label: "体重", value: "77.3kg" },
  { label: "二の腕(L)", value: "26.5cm" },
  { label: "ウエス���", value: "63cm" },
  { label: "二の腕(R)", value: "26.0cm" },
  { label: "下腹", value: "74cm" },
  { label: "体脂肪率", value: "21%" },
  { label: "ヒップ", value: "92cm" },
  { label: "内臓脂肪", value: "9" },
  { label: "太もも(L)", value: "48cm" },
  { label: "筋肉量", value: "31.2kg" },
  { label: "太もも(R)", value: "47.5cm" },
  { label: "基礎代謝量", value: "1420Kcal" },
];

export default function Metrics() {
  const [metric, setMetric] = useState("体重(kg)");
  const [date, setDate] = useState("2025-10-10");
  const [scale, setScale] = useState("30回");
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[16px]">
      <Header />
      <main className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto px-5 md:px-6 lg:px-8 pb-24 pt-6">
        {/* Title Stripe */}
        <div className="bg-[#E91E63] text-white h-11 flex items-center px-4 font-semibold mb-4">
          計測推移グラフ
        </div>

        {/* Filter Bar */}
        <div className="border border-neutral-300 rounded-none mb-4">
          <div className="flex gap-2 p-3">
            <select
              value={metric}
              onChange={(e) => setMetric(e.target.value)}
              className="flex-1 h-11 px-2 border border-neutral-300 rounded-none text-sm"
            >
              <option>体重(kg)</option>
              <option>ウエスト(cm)</option>
              <option>体脂肪率(%)</option>
            </select>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="flex-1 h-11 px-2 border border-neutral-300 rounded-none text-sm"
            />
            <select
              value={scale}
              onChange={(e) => setScale(e.target.value)}
              className="flex-1 h-11 px-2 border border-neutral-300 rounded-none text-sm"
            >
              <option>30回</option>
              <option>60回</option>
              <option>90回</option>
            </select>
            <button className="h-11 px-3 bg-neutral-300 text-neutral-700 rounded-none text-sm font-medium">
              検索
            </button>
          </div>
        </div>

        {/* Collapsible Row */}
        <div className="border border-neutral-300 rounded-none mb-4">
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full h-11 px-4 flex items-center text-left font-medium text-sm bg-neutral-50 hover:bg-neutral-100"
          >
            <span className="mr-2">{expanded ? "▼" : "▶"}</span>
            体重（kg）
          </button>
          {expanded && (
            <div className="p-4 border-t border-neutral-300 space-y-2 text-sm">
              <div>現在値：77.3 kg</div>
              <div>目標値：73.0 kg</div>
              <div>最終更新：2025-10-10</div>
            </div>
          )}
        </div>

        {/* Measurement Table - 2 columns */}
        <div className="mb-6 border border-neutral-300 rounded-none">
          {MEASUREMENT_DATA.map((item, idx) => (
            <div key={idx} className="flex border-t border-neutral-300 first:border-t-0">
              <div className="w-1/2 bg-[#E91E63] text-white px-3 py-2 text-sm font-medium h-11 flex items-center">
                {item.label}
              </div>
              <div className="w-1/2 bg-white border-l border-[#E91E63] px-3 py-2 text-sm h-11 flex items-center">
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Radar Chart */}
        <div className="mb-6">
          <RadarCard mock={AppData} title={`最新計測（2025-10-10）`} />
        </div>

        {/* Banner Section */}
        <div className="mb-4">
          <div className="bg-[#E91E63] text-white h-8 flex items-center px-4 text-xs font-semibold">
            お知らせ、キャンペーン
          </div>
          <a href="#" className="block">
            <div className="w-full aspect-video overflow-hidden">
              <img
                src={BANNER_IMG}
                alt="キャンペーンバナー"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </a>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
