import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormRotator – Rotate Test Data in Browser Forms Automatically",
  description: "Browser extension that cycles through realistic test data sets for form testing. Built for QA engineers and developers doing manual testing."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="cf3e175f-0f50-4be4-8933-475d951a0077"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
