import type { Metadata } from "next";
import "./layout.css";

export const metadata: Metadata = {
  title: "mb-backlog",
  description: "Personal backlog management application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
