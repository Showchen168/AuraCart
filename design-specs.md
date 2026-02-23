# Design Specifications - AuraCart

## 1. 色彩系統 (Color System)
- **Primary (主色)**: `#2563EB` (Blue-600)
  - Dark Mode 對應: `#3B82F6` (Blue-500)
- **Secondary (輔色/強調色)**: `#8B5CF6` (Purple-500) - 用於 AI 相關特效
  - Dark Mode 對應: `#A78BFA` (Purple-400)
- **Background (背景)**:
  - Light: `#F8FAFC` (Slate-50) / `#FFFFFF`
  - Dark: `#0F172A` (Slate-900) / `#1E293B` (Slate-800)
- **Text (主文字)**: 
  - Light: `#0F172A` (Slate-900)
  - Dark: `#F8FAFC` (Slate-50)
- **Muted (次要文字)**: 
  - Light: `#64748B` (Slate-500)
  - Dark: `#94A3B8` (Slate-400)

## 2. 字體系統 (Typography)
- **標題字體**: Inter, sans-serif
- **內文字體**: Inter, sans-serif
- **字號階層**:
  - H1: 3rem (48px), Font-bold, Tracking-tight
  - H2: 2.25rem (36px), Font-semibold
  - H3: 1.5rem (24px), Font-medium
  - Body: 1rem (16px), Font-normal
  - Small: 0.875rem (14px), Font-normal

## 3. 間距與佈局 (Spacing & Layout)
- 遵循 8pt Grid 系統 (e.g., margins/paddings of 8px, 16px, 24px, 32px).
- **Container Max-width**: `1280px` (Max-w-7xl).
- **卡片圓角**: `rounded-2xl` (16px).
- **按鈕圓角**: `rounded-full` 或 `rounded-lg` (8px).

## 4. UI 元件樣式庫
- **Primary Button**: 藍色背景，白色文字，Hover 時亮度稍微提升，需有平滑 Transition。
- **Outline Button**: 透明背景，藍色邊框與文字，Hover 時背景微淡藍色。
- **Card**:
  - Light: 白色背景，`shadow-sm`。
  - Dark: Slate-800 背景，無陰影或採用微弱純黑陰影，邊框 `border-slate-700`。
- **Glassmorphism (玻璃質感)**: 
  - `bg-white/70` 或 `bg-slate-900/70` 搭配 `backdrop-blur-md`。

## 5. 響應式斷點 (Breakpoints)
- **sm**: `640px` (手機大尺寸)
- **md**: `768px` (平板)
- **lg**: `1024px` (小桌面)
- **xl**: `1280px` (大桌面)
