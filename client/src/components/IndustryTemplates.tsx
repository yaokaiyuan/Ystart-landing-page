import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Hammer, ArrowRight } from "lucide-react";

const templates = [
  {
    icon: ShoppingCart,
    title: "零售業模板",
    description: "高效處理訂單流程，提升企業運營效率",
    features: [
      "品項管理 - 方便填單，優化商品信息錄入",
      "價錢計算 - 支持Excel匯出列印",
      "庫存管理 - 精準計算庫存成本",
      "訂單批次處理功能",
      "智能備貨建議算法"
    ]
  },
  {
    icon: Hammer,
    title: "裝修服務業模板",
    description: "優化經營策略，提升業務效率與競爭力",
    features: [
      "制式報價單模組 - 可一鍵複製",
      "價錢計算 - 材料成本自動計算",
      "備貨統計 - 多專案材料需求整合",
      "清點庫存 - 實時監控材料使用",
      "專案進度管理 - 整合施工排程"
    ]
  }
];

export default function IndustryTemplates() {
  return (
    <section className="py-20 md:py-24 bg-gradient-to-b from-background to-card">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            行業專屬模板，即用即上手
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            根據不同行業特性，提供專業化的管理模板
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {templates.map((template, index) => (
            <Card 
              key={index} 
              className="p-8 hover-elevate transition-all duration-300"
              data-testid={`card-template-${index}`}
            >
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <template.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-2">{template.title}</h3>
                    <p className="text-muted-foreground">{template.description}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {template.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                      <p className="text-sm text-foreground">{feature}</p>
                    </div>
                  ))}
                </div>

                <Button 
                  variant="outline" 
                  className="w-full"
                  data-testid={`button-learn-more-${index}`}
                >
                  了解更多
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
