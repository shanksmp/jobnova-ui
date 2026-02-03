"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { jobs as seedJobs } from "@/data/jobs";

const JobsContext = createContext(null);

const STORAGE_KEY = "jobnova_jobs_v1";

function safeLoad() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function safeSave(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export function JobsProvider({ children }) {
  // ✅ Always start with seedJobs so SSR + first client render match
  const [jobs, setJobs] = useState(seedJobs);
  const [hydrated, setHydrated] = useState(false);

  // ✅ After mount, load localStorage (client only)
  useEffect(() => {
    const stored = safeLoad();
    if (stored && Array.isArray(stored)) {
      setJobs(stored);
    }
    setHydrated(true);
  }, []);

  // ✅ Save after hydration (avoid overwriting storage with seedJobs on first mount)
  useEffect(() => {
    if (!hydrated) return;
    safeSave(jobs);
  }, [jobs, hydrated]);

  const sameId = (a, b) => String(a) === String(b);

  const toggleLike = (id) => {
    setJobs((prev) =>
      prev.map((j) => (sameId(j.id, id) ? { ...j, liked: !j.liked } : j))
    );
  };

  // If you want Apply to be one-way, change this to applied: true
  const toggleApplied = (id) => {
    setJobs((prev) =>
      prev.map((j) => (sameId(j.id, id) ? { ...j, applied: !j.applied } : j))
    );
  };

  const counts = useMemo(
    () => ({
      liked: jobs.filter((j) => j.liked).length,
      applied: jobs.filter((j) => j.applied).length,
    }),
    [jobs]
  );

  const value = useMemo(
    () => ({ jobs, counts, toggleLike, toggleApplied, setJobs, hydrated }),
    [jobs, counts, hydrated]
  );

  return <JobsContext.Provider value={value}>{children}</JobsContext.Provider>;
}

export function useJobs() {
  const ctx = useContext(JobsContext);
  if (!ctx) throw new Error("useJobs must be used inside <JobsProvider />");
  return ctx;
}
