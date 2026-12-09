import type { Metadata } from "next";
import { Layout, Navbar } from "nextra-theme-docs";
import { Head } from "nextra/components";
import { getPageMap } from "nextra/page-map";
import "nextra-theme-docs/style.css";
import "./styles.css";

export const metadata: Metadata = {
  title: {
    default: "Lexe Wallet Plugin Docs",
    template: "%s – Lexe Wallet Plugin Docs",
  },
  description:
    "Install, fund, and operate the standalone Lexe Lightning wallet plugin for mesh-llm paid inference.",
};

const logo = (
  <span className="meshllm-brand">
    <img
      className="meshllm-logo"
      src="/meshllm-logo.png"
      alt="meshllm"
      width="1210"
      height="376"
    />
  </span>
);

const navbar = (
  <Navbar
    logo={logo}
    projectLink="https://github.com/Mesh-LLM/lexe-wallet-plugin"
  />
);

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          navbar={navbar}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/Mesh-LLM/lexe-wallet-plugin/tree/main/docs-site/content"
          editLink="Edit this page on GitHub"
          feedback={{ content: "Question or correction? Open an issue →" }}
        >
          {children}
        </Layout>
      </body>
    </html>
  );
}
