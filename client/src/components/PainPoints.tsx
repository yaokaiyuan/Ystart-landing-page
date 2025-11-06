import { Puzzle, Clock, BarChart3, UserX, DollarSign } from "lucide-react";
import { Card } from "@/components/ui/card";

const painPoints = [
  {
    icon: Puzzle,
    title: "管理工具碎片化",
    description: "使用多個獨立工具管理客戶和庫存，導致信息分散、效率低下"
  },
  {
    icon: Clock,
    title: "時間壓力大",
    description: "一人身兼多職，缺乏高效工具導致工作時間過長，影響生活品質"
  },
  {
    icon: BarChart3,
    title: "數據難以整合分析",
    description: "缺乏統一的數據平台，難以對客戶行為和庫存狀況進行系統性分析"
  },
  {
    icon: UserX,
    title: "專業形象缺失",
    description: "缺乏專業的管理工具，在客戶溝通和訂單處理上顯得不夠專業"
  },
  {
    icon: DollarSign,
    title: "企業級軟體成本高昂",
    description: "市面上許多企業級管理軟體功能複雜且價格昂貴，不適合預算有限的自營業者"
  }
];

export default function PainPoints() {
  return (
    <section className="py-20 md:py-24 bg-gradient-to-b from-card to-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            自營業者面臨的五大挑戰
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            我們深入了解目標用戶在日常運營中遇到的痛點
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {painPoints.map((point, index) => (
            <Card 
              key={index} 
              className="p-6 hover-elevate transition-all duration-300"
              data-testid={`card-pain-${index}`}
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center">
                  <point.icon className="w-6 h-6 text-destructive" />
                </div>
                <h3 className="text-xl font-semibold">{point.title}</h3>
                <p className="text-muted-foreground">{point.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
