"use client";

import { useEffect, useState } from "react";

function formatIst(): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "";
  }
}

export function LocalTime({ prefix = "" }: { prefix?: string }) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => setTime(formatIst());
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!time) return null;

  return (
    <span className="font-mono tabular-nums" suppressHydrationWarning>
      {prefix}
      {time} IST
    </span>
  );
}
