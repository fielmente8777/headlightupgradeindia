"use client";

import Script from "next/script";
import { useEffect } from "react";

const GTM_ID = "GTM-MXN2HHS4";

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

export function track(event: string) {
  const w = window as DataLayerWindow;
  (w.dataLayer = w.dataLayer || []).push({ event });
}

/** Loads Tag Manager and sends call_click, whatsapp_click, instagram_click and quote_form_submit (after a lead is saved) events to it. */
export function Tracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.("a")?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("call_click");
      else if (href.startsWith("https://wa.me/")) track("whatsapp_click");
      else if (href.startsWith("https://ig.me/")) track("instagram_click");
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return (
    <>
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      <noscript>
        <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
      </noscript>
    </>
  );
}
