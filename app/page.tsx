import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DownloadSection } from "@/src/components/download-section";
import { SiteFooter } from "@/src/components/site-footer";
import { SiteHeader } from "@/src/components/site-header";
import { ThemeDemoImage } from "@/src/components/theme-demo-image";
import { getMessages } from "@/src/i18n/messages";

const pillars = [
  {
    title: "自主安全工作流",
    desc: "意图路由、探索侦察、任务规划、多工具并行执行与结构化报告，全链路纯 TypeScript 编排。",
  },
  {
    title: "桌面端与终端双端同源",
    desc: "Tauri 桌面应用与 Ink 终端 TUI 共享同一 NestJS 内核与 SSE 协议，界面与交互保持一致。",
  },
  {
    title: "本机隔离与人工审批",
    desc: "默认仅绑定本机回环地址，敏感操作支持 HITL 审批确认，可选 ExecGo 运行时沙箱执行。",
  },
] as const;

const showcaseDemos = [
  {
    light: "/demos/web-session-light.gif",
    dark: "/demos/web-session-dark.gif",
    alt: "SecBot 桌面版对话与结构化安全输出演示",
    label: "对话输出",
    title: "流式推理、表格与一键复制代码块",
  },
  {
    light: "/demos/web-tools-light.gif",
    dark: "/demos/web-tools-dark.gif",
    alt: "SecBot 桌面版内置安全工具清单演示",
    label: "安全工具",
    title: "内置安全工具与漏洞库矩阵",
  },
  {
    light: "/demos/web-settings-light.gif",
    dark: "/demos/web-settings-dark.gif",
    alt: "SecBot 桌面版全屏设置面板演示",
    label: "全屏设置",
    title: "外观主题、MCP、技能与审计配置",
  },
  {
    light: "/demos/web-model-light.gif",
    dark: "/demos/web-model-dark.gif",
    alt: "SecBot 桌面版模型配置演示",
    label: "多模型接入",
    title: "云端厂商与本地 Ollama 模型切换",
  },
] as const;

const docLinks = [
  { href: "/docs/ecosystem", label: "认识 SecBot" },
  { href: "/docs/secbot", label: "开始使用" },
  { href: "/docs/secbot/benchmark", label: "权威基准测试" },
  { href: "/docs/runtime", label: "运行与执行" },
  { href: "/docs/secbot/quickstart", label: "快速开始" },
] as const;

export default async function Home() {
  const messages = getMessages();

  return (
    <div className="min-h-screen bg-background">
      <div className="site-shell flex min-h-screen flex-col">
        <SiteHeader messages={messages} />
        <main className="page-main">
          <section className="home-hero">
            <div className="motion-enter home-hero-inner">
              <div className="home-hero-copy">
                <Link href="/#download" className="home-hero-kicker hover:opacity-85">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-start)]" />
                  <span>v0.0.14 · Latest</span>
                </Link>
                <h1 className="home-hero-title">{messages.home.heroTitle}</h1>
                <p className="home-hero-subtitle">{messages.home.heroSubtitle}</p>
                <div className="home-hero-actions">
                  <Link className="ui-button ui-button-primary" href="/#download">
                    {messages.home.downloadCta}
                  </Link>
                  <Link className="ui-button" href="/docs/secbot/quickstart">
                    {messages.home.ctaTs}
                  </Link>
                </div>
              </div>

              <figure className="home-hero-art">
                <div className="home-window-bar" aria-hidden="true">
                  <span className="home-window-dot" />
                  <span className="home-window-dot" />
                  <span className="home-window-dot" />
                  <span className="home-window-title">SecBot</span>
                </div>
                <ThemeDemoImage
                  light="/demos/web-home-light.gif"
                  dark="/demos/web-home-dark.gif"
                  alt="SecBot 桌面版极简对话界面演示"
                  width={960}
                  height={600}
                  priority
                  sizes="(min-width: 1024px) 78vw, 100vw"
                />
              </figure>
            </div>
          </section>

          <section className="home-pillars-section motion-enter motion-enter-delay-1" aria-label="核心特性">
            <div className="home-pillars-grid">
              {pillars.map((item) => (
                <article key={item.title} className="home-pillar-card">
                  <h2 className="home-pillar-title">{item.title}</h2>
                  <p className="home-pillar-desc">{item.desc}</p>
                </article>
              ))}
            </div>
          </section>

          <DownloadSection messages={messages} />

          <section
            className="home-showcase-section motion-enter motion-enter-delay-1"
            aria-labelledby="product-showcase"
          >
            <div className="home-showcase-head">
              <h2 id="product-showcase" className="section-title">
                产品实拍
              </h2>
              <p className="section-subtitle">
                浅色与深色双主题自适应，从对话输入、推理折叠到全屏设置保持一致的极简秩序。
              </p>
            </div>

            <div className="home-showcase-grid">
              {showcaseDemos.map((demo) => (
                <figure key={demo.dark} className="home-showcase-item">
                  <div className="home-showcase-frame">
                    <ThemeDemoImage
                      light={demo.light}
                      dark={demo.dark}
                      alt={demo.alt}
                      width={960}
                      height={600}
                      sizes="(min-width: 768px) 45vw, 100vw"
                    />
                  </div>
                  <figcaption>
                    <span className="home-showcase-title">{demo.title}</span>
                    <span className="home-showcase-label">{demo.label}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section
            className="home-docs-section motion-enter motion-enter-delay-2 mx-auto w-full max-w-6xl px-5 py-12"
            aria-labelledby="docs-entrypoints"
          >
            <div className="section-head">
              <h2 id="docs-entrypoints" className="section-title">
                继续阅读
              </h2>
            </div>
            <div className="home-doc-links">
              {docLinks.map((item) => (
                <Link key={item.href} href={item.href}>
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        </main>
        <SiteFooter messages={messages} />
      </div>
    </div>
  );
}
