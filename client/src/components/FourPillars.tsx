import { Award, Zap, Clock, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";

const pillars = [
  {
    icon: Award,
    title: "專業形象",
    description: "透過教學內容創作與經驗分享，建立專業權威，吸引潛在用戶"
  },
  {
    icon: Zap,
    title: "效率工具",
    description: "縮短工時，提升效率，協助自營業者實現兼職創業與被動收入"
  },
  {
    icon: Clock,
    title: "時間自由",
    description: "透過優化時間分配，讓用戶擁有更多自由時間，追求個人興趣"
  },
  {
    icon: Heart,
    title: "享受人生",
    description: "提高生活品質，平衡工作與生活，實現個人價值與人生目標"
  }
];

export default function FourPillars() {
  return (
    <section className="py-20 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            核心價值與使命
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            幫助用戶實現時間自由，透過效率工具釋放時間，從而有更多機會去體驗和享受生活
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => (
            <Card 
              key={index} 
              className="p-6 hover-elevate transition-all duration-300"
              data-testid={`card-pillar-${index}`}
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <pillar.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{pillar.title}</h3>
                <p className="text-muted-foreground">{pillar.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
