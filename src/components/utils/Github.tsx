import { cloneElement, useEffect, useMemo, useState } from "react";
import { ActivityCalendar } from "react-activity-calendar";
import { githubConfig } from "./GithubConfig";
import { Icon } from "@iconify/react";
import fallback from "@/data/github-contributions.json";

type ContributionItem = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type APIContribution = {
  date: string;
  count: number;
  level: number;
};

function filterLastYear(contributions: ContributionItem[]): ContributionItem[] {
  const today = new Date();
  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(today.getFullYear() - 1);
  const oneYearAgoStr = oneYearAgo.toISOString().split("T")[0];
  const todayStr = today.toISOString().split("T")[0];

  return contributions
    .filter((item) => item.date >= oneYearAgoStr && item.date <= todayStr)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export default function Github() {
  const [contributions, setContributions] = useState<ContributionItem[]>(
    fallback.contributions as ContributionItem[],
  );
  const [totalContributions, setTotalContributions] = useState<number>(
    fallback.total,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchData() {
      try {
        setIsLoading(true);
        const response = await fetch(
          `${githubConfig.apiUrl}/${githubConfig.username}`,
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        if (data?.contributions && Array.isArray(data.contributions)) {
          const valid: ContributionItem[] = data.contributions.map(
            (item: APIContribution) => ({
              date: item.date,
              count: item.count || 0,
              level: (Math.min(Math.max(item.level || 0, 0), 4) as
                | 0
                | 1
                | 2
                | 3
                | 4),
            }),
          );

          const filtered = filterLastYear(valid);
          if (filtered.length > 0 && isMounted) {
            const total = filtered.reduce((sum, item) => sum + item.count, 0);
            setTotalContributions(total);
            setContributions(filtered);
            setHasError(false);
          }
        }
      } catch (err) {
        console.warn("Could not fetch live GitHub contributions, using cached fallback:", err);
        if (!fallback?.contributions?.length && isMounted) {
          setHasError(true);
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Compute contribution metrics
  const stats = useMemo(() => {
    let activeDays = 0;
    let longestStreak = 0;
    let currentStreakCounter = 0;

    for (const c of contributions) {
      if (c.count > 0) {
        activeDays++;
        currentStreakCounter++;
        if (currentStreakCounter > longestStreak) {
          longestStreak = currentStreakCounter;
        }
      } else {
        currentStreakCounter = 0;
      }
    }

    // Calculate current streak from newest day backward
    let currentStreak = 0;
    for (let i = contributions.length - 1; i >= 0; i--) {
      if (contributions[i].count > 0) {
        currentStreak++;
      } else {
        // If today has 0 commits yet, don't break streak if yesterday was active
        if (i === contributions.length - 1) continue;
        break;
      }
    }

    return {
      activeDays,
      longestStreak,
      currentStreak,
      activeRate: Math.round((activeDays / Math.max(contributions.length, 1)) * 100),
    };
  }, [contributions]);

  return (
    <section className="py-8 lg:py-12">
      <div className="space-y-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-custom-red text-4xl italic tracking-tighter font-bold">
              {githubConfig.title}
            </h2>
            <p className="text-muted-foreground text-sm mt-1">
              <b>{githubConfig.username}</b>&apos;s {githubConfig.subtitle}
            </p>
          </div>

          <a
            href={`https://github.com/${githubConfig.username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group self-start sm:self-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-3.5 py-1.5 text-xs text-neutral-300 transition-all hover:border-white/25 hover:bg-white/8 hover:text-white"
          >
            <Icon icon="lineicons:github" className="h-4 w-4" />
            <span className="font-mono">@{githubConfig.username}</span>
            <Icon
              icon="lucide:arrow-up-right"
              className="h-3.5 w-3.5 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        {/* Content Card */}
        {hasError && contributions.length === 0 ? (
          <div className="text-muted-foreground border-border rounded-xl border-2 border-dashed p-8 text-center">
            <div className="bg-muted mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full">
              <Icon icon="lineicons:github" className="h-8 w-8" />
            </div>
            <p className="mb-2 font-medium">{githubConfig.errorState.title}</p>
            <p className="mb-4 text-sm">
              {githubConfig.errorState.description}
            </p>
            <a
              href={`https://github.com/${githubConfig.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium hover:bg-white/20 transition-colors"
            >
              <Icon icon="lineicons:github" className="h-5 w-5" />
              {githubConfig.errorState.buttonText}
            </a>
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/50 p-5 sm:p-6 backdrop-blur-xl shadow-2xl">
            {/* Top gradient highlight border */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mb-6">
              <div className="rounded-xl border border-white/[0.07] bg-white/2 p-3 transition-colors hover:bg-white/8">
                <span className="text-[10.5px] uppercase tracking-wider text-neutral-400 font-mono">
                  Contributions
                </span>
                <p className="text-xl font-bold text-white mt-0.5">
                  {totalContributions.toLocaleString()}
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-white/2 p-3 transition-colors hover:bg-white/4">
                <span className="text-[10.5px] uppercase tracking-wider text-neutral-400 font-mono">
                  Active Days
                </span>
                <p className="text-xl font-bold text-white mt-0.5">
                  {stats.activeDays}{" "}
                  <span className="text-xs font-normal text-neutral-400">
                    ({stats.activeRate}%)
                  </span>
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-white/2 p-3 transition-colors hover:bg-white/4">
                <span className="text-[10.5px] uppercase tracking-wider text-neutral-400 font-mono">
                  Current Streak
                </span>
                <p className="text-xl font-bold text-emerald-400 mt-0.5">
                  {stats.currentStreak}{" "}
                  <span className="text-xs font-normal text-neutral-400">
                    day{stats.currentStreak === 1 ? "" : "s"}
                  </span>
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-white/2 p-3 transition-colors hover:bg-white/4">
                <span className="text-[10.5px] uppercase tracking-wider text-neutral-400 font-mono">
                  Longest Streak
                </span>
                <p className="text-xl font-bold text-white mt-0.5">
                  {stats.longestStreak}{" "}
                  <span className="text-xs font-normal text-neutral-400">
                    days
                  </span>
                </p>
              </div>
            </div>

            {/* Calendar Canvas */}
            <div className="w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden flex justify-center py-1">
              <ActivityCalendar
                data={contributions}
                blockSize={11}
                blockMargin={3}
                blockRadius={2.5}
                fontSize={12}
                colorScheme="dark"
                maxLevel={4}
                showTotalCount={false}
                showColorLegend={true}
                theme={{
                  dark: [
                    "#161b22", // Clean dark gray (no commits)
                    "#0e4429", // Level 1 green
                    "#006d32", // Level 2 green
                    "#26a641", // Level 3 green
                    "#39d353", // Level 4 green
                  ],
                }}
                labels={{
                  legend: {
                    less: "Less",
                    more: "More",
                  },
                }}
                renderBlock={(block, activity) =>
                  cloneElement(block, {
                    className:
                      "cursor-pointer transition-all duration-150 hover:brightness-125 hover:stroke hover:stroke-white/30",
                    children: (
                      <title>
                        {activity.count === 0
                          ? `No contributions on ${activity.date}`
                          : `${activity.count} contribution${activity.count === 1 ? "" : "s"} on ${activity.date}`}
                      </title>
                    ),
                  })
                }
              />
            </div>

            {/* Live Indicator footer */}
            <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-neutral-400">
              <span className="flex items-center gap-1.5 font-mono">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Synced with GitHub
              </span>
              <span className="font-mono text-neutral-400">Past 12 months</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}