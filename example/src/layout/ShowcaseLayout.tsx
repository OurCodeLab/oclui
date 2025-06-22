import React from "react";
import { MainNav } from "./MainNav";

interface ShowcaseLayoutProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  code?: string;
}

export const ShowcaseLayout: React.FC<ShowcaseLayoutProps> = ({
  title,
  description,
  children,
  code
}) =>
  <div className="oclui-app-layout">
    <MainNav />
    <main className="oclui-main-content">
      <section className="oclui-section">
        <h2>
          {title}
        </h2>
        {description &&
          <p style={{ color: "#b2bec3", marginBottom: 24 }}>
            {description}
          </p>}
        <div style={{ marginBottom: 32 }}>
          {children}
        </div>
        {code &&
          <pre
            style={{
              background: "#181c24",
              color: "#7fdbff",
              borderRadius: 8,
              padding: 16,
              fontSize: 14,
              overflowX: "auto"
            }}
          >
            {code}
          </pre>}
      </section>
    </main>
  </div>;
