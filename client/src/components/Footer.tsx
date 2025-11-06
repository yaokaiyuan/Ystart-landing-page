import { Mail, Youtube, Facebook, Instagram } from "lucide-react";

const footerLinks = {
  product: [
    { name: "產品功能", href: "#features" },
    { name: "行業模板", href: "#templates" },
    { name: "定價方案", href: "#pricing" },
    { name: "使用案例", href: "#" }
  ],
  resources: [
    { name: "使用文檔", href: "#" },
    { name: "教學影片", href: "#" },
    { name: "部落格", href: "#" },
    { name: "常見問題", href: "#" }
  ],
  company: [
    { name: "關於我們", href: "#" },
    { name: "聯繫我們", href: "#" },
    { name: "隱私政策", href: "#" },
    { name: "服務條款", href: "#" }
  ]
};

const socialLinks = [
  { icon: Mail, href: "mailto:contact@ystart.com", label: "Email" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" }
];

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Ystart
            </h3>
            <p className="text-muted-foreground mb-6 max-w-sm">
              賦能自營業者，開啟高效創業新篇章。透過 Yboard 管理平台，實現時間自由與個人價值。
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-muted hover-elevate active-elevate-2 flex items-center justify-center transition-all"
                  data-testid={`link-social-${index}`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">產品</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-product-${index}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">資源</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-resource-${index}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">公司</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-company-${index}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2025 Ystart 優啟科技有限公司. 保留所有權利。</p>
        </div>
      </div>
    </footer>
  );
}
