# Yboard Landing Page Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern B2B SaaS platforms like Linear, Vercel, and Notion, emphasizing dark tech aesthetics with high contrast and professional polish. The design prioritizes conversion optimization while maintaining visual sophistication.

## Core Design Principles
1. **Dark Tech Aesthetic**: Professional, modern interface with deep backgrounds and bright accents
2. **Conversion-Focused**: Clear hierarchy guiding users toward trial signup
3. **Trust & Credibility**: Data visualization, feature showcases, and concrete benefits
4. **Efficient Information Architecture**: Dense but scannable content presentation

## Typography System
- **Primary Font**: Inter or Plus Jakarta Sans (via Google Fonts)
- **Accent/Display Font**: Space Grotesk for headlines
- **Hierarchy**:
  - Hero headline: text-5xl to text-7xl, font-bold
  - Section headers: text-3xl to text-4xl, font-semibold
  - Subsections: text-xl to text-2xl, font-medium
  - Body text: text-base to text-lg, font-normal
  - Captions/labels: text-sm, font-medium

## Layout System
**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm (p-4, gap-8, mb-16, py-24, etc.)

**Container Strategy**:
- Full-width sections with max-w-7xl inner containers
- Content sections: max-w-6xl
- Responsive padding: px-4 md:px-8 lg:px-12

## Page Structure

### 1. Hero Section (100vh)
- **Layout**: Two-column split (60/40) - left: content, right: product preview/dashboard mockup image
- **Content**: 
  - Ystart logo top-left, navigation top-right (產品功能, 行業模板, 定價, 開始試用)
  - Large headline: "賦能自營業者，開啟高效創業新篇章"
  - Subheadline explaining Yboard's value proposition
  - Dual CTAs: Primary "開始3個月免費試用", Secondary "觀看演示"
  - Trust indicator: "已幫助 1,000+ 自營業者提升效率"
- **Visual**: Product dashboard screenshot or app interface mockup with subtle glow effect

### 2. Four-Pillar Value Section (py-20)
- **Layout**: Four-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- **Content**: Each pillar (專業形象, 效率工具, 時間自由, 享受人生) with:
  - Icon (use Heroicons)
  - Title (text-xl, font-semibold)
  - Description (text-base)
- **Treatment**: Cards with subtle borders, hover lift effect

### 3. Problem-Solution Section (py-24)
- **Layout**: Alternating two-column layouts
- **Part A - Pain Points** (bg with subtle gradient):
  - Header: "自營業者面臨的五大挑戰"
  - Grid of 5 pain point cards (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
  - Each card: Icon, title, description
- **Part B - Yboard Solutions**:
  - Mirror layout showing how Yboard solves each pain point
  - Connection lines/arrows between problems and solutions (subtle, not overwhelming)

### 4. Product Features Showcase (py-24)
- **Layout**: Large centered section with feature tabs or cards
- **Content**:
  - Main heading: "一站式管理平台，專為您設計"
  - Three key features in cards: 整合式平台, 數據驅動決策, 高性價比
  - Each feature card includes: icon, title, bullet points, micro-illustration or chart
- **Visual Enhancement**: Subtle animated data visualizations (charts, graphs) to emphasize analytics capability

### 5. Industry Templates Section (py-24, dark gradient background)
- **Layout**: Two-column showcase
- **Content**:
  - Section header: "行業專屬模板，即用即上手"
  - Template cards for 零售業 and 裝修服務業
  - Each template shows: workflow diagram, key features list, "了解更多" link
- **Visual**: Flow diagrams showing order/project process

### 6. Pricing Tiers (py-24)
- **Layout**: Three-column pricing cards (grid-cols-1 md:grid-cols-3)
- **Content**:
  - Cards for: 基本試用版, 完整個人版, 企業版
  - Each card: tier name, duration/user count, feature list with checkmarks, CTA button
  - Middle card (個人版) highlighted as "most popular"
- **Treatment**: Cards with borders, recommended tier with accent glow

### 7. Social Proof / Trust Section (py-16)
- **Layout**: Centered stats + testimonial grid
- **Content**:
  - Key metrics in 3-4 columns: users served, time saved, customer satisfaction
  - 2-3 brief testimonials with user avatar placeholders, name, business type

### 8. Final CTA Section (py-24, accent gradient background)
- **Layout**: Centered content
- **Content**:
  - Bold headline: "準備好開啟高效創業了嗎？"
  - Subtext about 3-month free trial
  - Large primary CTA button
  - Secondary text: "無需信用卡，立即開始"

### 9. Footer (py-16)
- **Layout**: Four-column grid
- **Content**:
  - Column 1: Ystart logo, tagline
  - Column 2: 產品 (links to features, templates, pricing)
  - Column 3: 資源 (documentation, tutorials, blog)
  - Column 4: 聯繫我們 (email, social media icons)
- **Bottom bar**: Copyright, privacy policy, terms

## Component Library

### Buttons
- **Primary CTA**: Bright accent (blue/cyan glow), medium-large size, font-semibold, rounded-lg
- **Secondary**: Outline style with subtle border, same typography
- **Ghost**: Text-only with underline on hover

### Cards
- **Feature Cards**: Subtle border, p-6 to p-8, rounded-xl, hover:shadow-xl transition
- **Pricing Cards**: Border, p-8, rounded-2xl, highlight card with accent border glow

### Icons
- **Library**: Heroicons (outline style for features, solid for small accents)
- **Usage**: Consistent size (h-8 w-8 for features, h-12 w-12 for section icons)

### Form Elements
- Input fields: Dark background with lighter border, focus:border-accent, rounded-lg, p-3

## Images

### Hero Image
**Description**: High-quality product screenshot or 3D mockup of Yboard dashboard showing clean, modern interface with customer management and inventory views. Dark-themed UI with data tables, charts, and professional layout.
**Placement**: Right side of hero section (40% width), with subtle shadow/glow effect

### Additional Images
- **Product Features Section**: UI screenshots showing specific features (customer list, inventory dashboard, reports)
- **Industry Templates**: Workflow diagrams or interface previews for retail/renovation templates
- **Optional**: Team/office photo in about/trust section (if authentic images available)

## Animation Guidelines
**Minimal & Purposeful**:
- Fade-in on scroll for section headers only
- Subtle hover lift (transform: translateY(-4px)) on cards
- Data counter animations in stats section
- NO complex scroll-triggered animations, parallax, or decorative effects

## Accessibility
- High contrast ratios for dark theme (white/light text on dark backgrounds)
- Focus states with visible outlines
- Semantic HTML structure
- Alt text for all images and icons