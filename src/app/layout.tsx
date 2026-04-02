import type { Metadata } from "next";
import "@/styles/globals.css";
import { StoreProvider } from "@/lib/store";
import NavBar from "@/components/NavBar";

export const metadata: Metadata = {
  title: "AMR/AI Review Workbench",
  description: "Scoping review of AI in antimicrobial resistance research",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <NavBar />
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
