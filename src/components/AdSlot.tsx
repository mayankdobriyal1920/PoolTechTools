"use client";

import { useEntitlement } from "@/hooks/useEntitlement";
import { useEffect } from "react";

interface AdSlotProps {
  slot: string;
  format?: "auto" | "rectangle" | "horizontal";
  className?: string;
}

export function AdSlot({ slot, format = "auto", className = "" }: AdSlotProps) {
  const { isPro, loading } = useEntitlement();

  useEffect(() => {
    if (loading || isPro) return;
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {}
  }, [loading, isPro]);

  if (loading || isPro) return null;

  const clientId =
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? "ca-pub-3366036914417048";

  return (
    <div className={`ad-slot ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={clientId}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
