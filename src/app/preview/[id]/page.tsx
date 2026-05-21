"use client";

import * as React from "react";

export default function PreviewPage() {
  const [html, setHtml] = React.useState("");

  React.useEffect(() => {
    const raw = window.localStorage.getItem("portify_form_data");
    if (!raw) return;
    fetch("/api/generate-portfolio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ portfolioData: JSON.parse(raw) })
    }).then((response) => response.json()).then((payload) => setHtml(payload.html));
  }, []);

  return html ? <iframe title="Portfolio preview" className="h-screen w-screen border-0" srcDoc={html} /> : <main className="flex min-h-screen items-center justify-center">Loading preview...</main>;
}
