import { Button } from "@/components/ui/button";

export default function FinalCTA() {
  const handleStartTrial = () => {
    console.log('Final CTA - Start trial clicked');
  };

  return (
    <section className="py-20 md:py-24 bg-gradient-to-br from-primary/10 via-background to-accent/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="relative max-w-4xl mx-auto px-4 md:px-8 lg:px-12 text-center space-y-8">
        <h2 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
          準備好開啟高效創業了嗎？
        </h2>
        
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          立即開始3個月免費試用，無需信用卡，體驗 Yboard 如何幫助您實現時間自由
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="text-lg px-8"
            onClick={handleStartTrial}
            data-testid="button-final-cta"
          >
            開始3個月免費試用
          </Button>
          <p className="text-sm text-muted-foreground">
            無需信用卡，立即開始
          </p>
        </div>

        <div className="pt-8 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div>
            <div className="text-3xl font-bold text-primary">1,000+</div>
            <div className="text-sm text-muted-foreground mt-1">活躍用戶</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">40%</div>
            <div className="text-sm text-muted-foreground mt-1">效率提升</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">98%</div>
            <div className="text-sm text-muted-foreground mt-1">客戶滿意度</div>
          </div>
        </div>
      </div>
    </section>
  );
}
