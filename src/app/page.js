"use client";

import { useMemo, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import TopTabs from "@/components/job/TopTabs";
import HeaderBar from "@/components/job/HeaderBar";
import JobCard from "@/components/job/JobCard";
import { jobs as initialJobs } from "@/data/jobs";

export default function Home() {
  const [activeTab, setActiveTab] = useState("matched");
  const [jobs, setJobs] = useState(initialJobs);

  const counts = useMemo(() => {
    return {
      liked: jobs.filter((j) => j.liked).length,
      applied: jobs.filter((j) => j.applied).length,
    };
  }, [jobs]);

  const visibleJobs = useMemo(() => {
    if (activeTab === "matched") return jobs;
    if (activeTab === "liked") return jobs.filter((j) => j.liked);
    if (activeTab === "applied") return jobs.filter((j) => j.applied);
    return jobs;
  }, [activeTab, jobs]);

  function handleToggleLike(id) {
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, liked: !j.liked } : j))
    );
  }

  function handleApply(id) {
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, applied: true } : j))
    );
  }

  return (
    <DashboardLayout>
      <TopTabs activeTab={activeTab} onChange={setActiveTab} counts={counts} />
      <HeaderBar />

      {visibleJobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          onToggleLike={handleToggleLike}
          onApply={handleApply}
        />
      ))}
    </DashboardLayout>
  );
}
