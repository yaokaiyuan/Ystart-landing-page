import { Button } from "@/components/ui/button";
import dashboardImage from "@assets/generated_images/Yboard_dashboard_product_mockup_1bf0b216.png";

export default function HeroSection() {
  const handleStartTrial = () => {
    console.log('Start trial clicked');
  };

  const handleWatchDemo = () => {
    console.log('Watch demo clicked');
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5"></div>
      
      <div className="relative w-full max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                賦能自營業者
                <br />
                <span className="text-primary">開啟高效創業</span>
                <br />
                新篇章
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
                專為中小型企業和自營業者量身打造的管理平台，整合客戶與庫存管理，幫助您縮短工時、提升效率，專注於核心業務與個人成長。
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="text-lg px-8"
                onClick={handleStartTrial}
                data-testid="button-start-trial"
              >
                開始3個月免費試用
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8"
                onClick={handleWatchDemo}
                data-testid="button-watch-demo"
              >
                觀看演示
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              已幫助 <span className="text-primary font-semibold">1,000+</span> 自營業者提升效率
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full"></div>
            <img 
              src={dashboardImage} 
              alt="Yboard 管理平台介面"
              className="relative rounded-xl shadow-2xl border border-border"
              data-testid="img-dashboard-preview"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
