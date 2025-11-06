import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const plans = [
  {
    name: "基本試用版",
    duration: "3 個月",
    price: "免費",
    description: "快速上手、驗證需求",
    features: [
      "全模組功能",
      "客戶管理",
      "庫存管理",
      "基礎數據分析",
      "行業模板",
      "雲端同步"
    ],
    cta: "開始免費試用",
    highlighted: false
  },
  {
    name: "完整個人版",
    duration: "按月訂閱",
    price: "聯繫我們",
    description: "最受歡迎的方案",
    features: [
      "完整功能模組",
      "高級數據分析",
      "所有行業模板",
      "優先客服支援",
      "定期功能更新",
      "資料備份與還原"
    ],
    cta: "立即訂閱",
    highlighted: true,
    popular: true
  },
  {
    name: "企業版",
    duration: "客製化",
    price: "客製報價",
    description: "為團隊打造",
    features: [
      "完整功能模組（含高級分析）",
      "多人協同授權",
      "客製化模板",
      "專屬客戶經理",
      "API 整合",
      "進階安全性"
    ],
    cta: "聯繫銷售",
    highlighted: false
  }
];

export default function Pricing() {
  const handleSelectPlan = (planName: string) => {
    console.log(`Selected plan: ${planName}`);
  };

  return (
    <section className="py-20 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            選擇適合您的方案
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            靈活的訂閱模式，滿足不同階段的需求
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={`p-8 hover-elevate transition-all duration-300 relative ${
                plan.highlighted ? 'border-primary shadow-lg' : ''
              }`}
              data-testid={`card-pricing-${index}`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                  最受歡迎
                </Badge>
              )}
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>

                <div>
                  <div className="text-4xl font-bold">{plan.price}</div>
                  <div className="text-sm text-muted-foreground mt-1">{plan.duration}</div>
                </div>

                <div className="space-y-3">
                  {plan.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  className="w-full"
                  variant={plan.highlighted ? "default" : "outline"}
                  onClick={() => handleSelectPlan(plan.name)}
                  data-testid={`button-select-plan-${index}`}
                >
                  {plan.cta}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
