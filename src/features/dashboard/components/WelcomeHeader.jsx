import React, { useState, useEffect, useMemo } from "react";
import Skeleton from "react-loading-skeleton";

const getTimeGreeting = (date) => {
  const hour = date.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  if (hour < 21) return "Good evening";
  return "Good night";
};

const WelcomeHeader = ({
  greeting,       // optional override
  heading,
  isOnline,
  officerName,
  loading,
}) => {
  const [now, setNow] = useState(() => new Date());

  // Re-check every minute so the greeting flips at 12:00 / 17:00 / 21:00
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60 * 1000);
    return () => clearInterval(id);
  }, []);

  const autoGreeting = useMemo(() => getTimeGreeting(now), [now]);
  const displayGreeting = greeting || autoGreeting;

  if (loading) {
    return (
      <div className="flex items-center justify-between mb-6">
        <div>
          <Skeleton width={120} height={14} />
          <Skeleton width={180} height={28} style={{ marginTop: 8 }} />
        </div>
        <Skeleton width={78} height={28} borderRadius={9999} />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <p className="text-sm text-slate-500">
          <span className="text-[10px] md:text-xs font-bold text-green-600 uppercase tracking-widest mb-0.5 md:mb-1">
            {displayGreeting}{officerName ? `, ${officerName}` : ""}
          </span>
        </p>
        <h1 className="text-3xl font-normal text-slate-800">
          {heading || "Overview"}
        </h1>
      </div>

      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition-colors
          ${
            isOnline
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-slate-200 bg-slate-50 text-slate-500"
          }`}
      >
        <span className="relative flex h-2 w-2">
          {isOnline && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          )}
          <span
            className={`relative inline-flex h-2 w-2 rounded-full ${
              isOnline ? "bg-emerald-500" : "bg-slate-400"
            }`}
          />
        </span>
        {isOnline ? "Online" : "Offline"}
      </span>
    </div>
  );
};

export default WelcomeHeader;