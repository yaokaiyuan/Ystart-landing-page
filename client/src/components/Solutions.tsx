import { Layers, Sparkles, LineChart, TrendingUp, Wallet } from "lucide-react";
import { Card } from "@/components/ui/card";

const solutions = [
  {
    icon: Layers,
    title: "整合式平台",
    description: "將客戶管理和庫存管理功能整合在一個 App 中，實現信息統一管理，解決工具碎片化問題"
  },
  {
    icon: Sparkles,
    title: "流程簡化與自動化",
    description: "優化操作流程，減少手動輸入和重複性工作，節省用戶時間，提高工作效率"
  },
  {
    icon: LineChart,
    title: "直觀的數據報告",
    description: "提供易於理解的圖表和報告，幫助用戶快速掌握業務狀況，支持數據驅動決策"
  },
  {
    icon: TrendingUp,
    title: "提升專業度",
    description: "標準化的客戶溝通記錄和訂單處理流程，有助於提升自營業者在客戶心中的專業形象"
  },
  {
    icon: Wallet,
    title: "經濟實惠",
    description: "提供符合中小型企業和自營業者預算的訂閱模式，降低使用門檻，解決高昂企業級軟體成本問題"
  }
];

export default function Solutions() {
  return (
    <section className="py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            Yboard 解決方案
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            為自營業者創造價值，有效解決市場痛點
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <Card 
              key={index} 
              className="p-6 hover-elevate transition-all duration-300"
              data-testid={`card-solution-${index}`}
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <solution.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{solution.title}</h3>
                <p className="text-muted-foreground">{solution.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
