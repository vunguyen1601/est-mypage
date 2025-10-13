export const AppData = {
  user: {
    id: "U123456",
    name: "山田 花子",
    memberId: "00012345",
    email: "hanako.yamada@example.com",
    phone: "09012345678",
    zip: "1500001",
    prefecture: "東京都",
    address1: "渋谷区神宮前1-2-3",
    address2: "メゾン青山101",
    dmPreference: "受け取る",
    password: "********",
  },
  currentReservation: {
    date: "2025-10-10",
    time: "14:00",
    storeId: "store-tokyo",
    course: "ボディコース 60分",
    note: "",
  },
  coursesSelectable: [
    { id: "course-1", label: "ボディコース 60分" },
    { id: "course-2", label: "フェイシャル 45分" },
    { id: "course-3", label: "痩身スペシャル 90分" }
  ],
  contracts: [
    { id: "ctr-1", title: "痩身12��コース", status: "有効" },
    { id: "ctr-2", title: "フェイシャル体験", status: "完了" }
  ],
  purchases: [
    { id: "p-1", title: "ホームケアジェル", qty: 1 },
    { id: "p-2", title: "ビタミンCサプリ", qty: 2 }
  ],
  visitsRecent: [
    { id: "v-1", date: "2025-09-25", store: "新宿店", course: "ボディコース 60分" },
    { id: "v-2", date: "2025-08-20", store: "渋谷店", course: "フェイシャル 45分" },
    { id: "v-3", date: "2025-07-11", store: "新宿店", course: "痩身スペシャル 90分" },
    { id: "v-4", date: "2025-06-15", store: "池袋店", course: "リラックスボディ 60分" },
    { id: "v-5", date: "2025-05-30", store: "銀座店", course: "フェイスケア 45分" }
  ],
  metricsLatest: {
    date: "2025-09-25",
    table: [
      { label: "体重", value: "54.2kg" },
      { label: "体脂肪率", value: "23.1%" },
      { label: "内臓脂肪", value: "5" },
      { label: "筋肉量", value: "38.0kg" }
    ]
  },
  metricsTimeseries: {
    options: ["体重", "体脂肪率", "筋肉量"],
    series: [
      { date: "2025-07-01", weight: 55.0, fat: 24.0, muscle: 37.5 },
      { date: "2025-08-01", weight: 54.6, fat: 23.6, muscle: 37.8 },
      { date: "2025-09-01", weight: 54.2, fat: 23.1, muscle: 38.0 }
    ]
  },
  store: {
    id: "store-tokyo",
    name: "エルセーヌ 新宿店",
    phone: "03-1234-5678",
    address: "東京都新宿区西新宿2-8-1"
  },
  reservations: [
    { id: "r-1001", date: "2025-09-10", time: "10:00", store: "新宿店", course: "ボディコース 60分", status: "来店済" },
    { id: "r-1002", date: "2025-08-03", time: "13:30", store: "渋谷店", course: "フェイシャル 45分", status: "キャンセル" },
    { id: "r-1003", date: "2025-07-21", time: "16:00", store: "新宿店", course: "痩身スペシャル 90分", status: "来店済" }
  ]
} as const;

export type AppDataType = typeof AppData;
