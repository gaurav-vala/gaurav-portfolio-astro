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

function filterLastEightMonths(contributions: ContributionItem[]): ContributionItem[] {
  const sorted = [...contributions].sort((a, b) => a.date.localeCompare(b.date));
  if (sorted.length === 0) return [];

  const today = new Date();
  const eightMonthsAgo = new Date(today);
  eightMonthsAgo.setMonth(today.getMonth() - 8);
  const eightMonthsAgoStr = eightMonthsAgo.toISOString().split("T")[0];
  const todayStr = today.toISOString().split("T")[0];

  const recent = sorted.filter(
    (item) => item.date >= eightMonthsAgoStr && item.date <= todayStr,
  );
  if (recent.length > 0) return recent;

  return sorted.slice(-244);
}

// Deterministic initial state so SSR output and the first client render match
// regardless of the date. The rolling 8-month window is applied after mount.
const fallbackContributions = [...(fallback.contributions as ContributionItem[])].sort(
  (a, b) => a.date.localeCompare(b.date),
);
const initialContributions = fallbackContributions.slice(-244);
const initialTotal = initialContributions.reduce((sum, item) => sum + item.count, 0);

export default function Github() {
  const [contributions, setContributions] = useState<ContributionItem[]>(
    initialContributions,
  );
  const [totalContributions, setTotalContributions] = useState<number>(
    initialTotal,
  );
  const [hasError, setHasError] = useState(false);
  // Start with the default dark theme so SSR and first client render match;
  // the effect below syncs the real theme after mount.
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const updateTheme = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    updateTheme();
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const recent = filterLastEightMonths(fallbackContributions);
    setContributions(recent);
    setTotalContributions(recent.reduce((sum, item) => sum + item.count, 0));
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function fetchData() {
      try {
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

          const filtered = filterLastEightMonths(valid);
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
      }
    }

    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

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

    let currentStreak = 0;
    for (let i = contributions.length - 1; i >= 0; i--) {
      if (contributions[i].count > 0) {
        currentStreak++;
      } else {
        if (i === contributions.length - 1) continue;
        break;
      }
    }

    return {
      activeDays,
      longestStreak,
      currentStreak,
    };
  }, [contributions]);

  return (
    <section className="py-6 lg:py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-custom-red text-2xl lg:text-3xl tracking-[-0.015em] font-normal">
            {githubConfig.title}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 font-mono mt-1.5">
            {totalContributions.toLocaleString()} contributions
            <span className="text-neutral-400 dark:text-neutral-600"> · </span>
            {stats.activeDays} active days
            <span className="text-neutral-400 dark:text-neutral-600"> · </span>
            {stats.longestStreak}d best streak
            {stats.currentStreak > 0 && (
              <>
                <span className="text-neutral-400 dark:text-neutral-600"> · </span>
                <span className="text-emerald-600 dark:text-emerald-400">{stats.currentStreak}d active</span>
              </>
            )}
          </p>
        </div>

        <a
          href={`https://github.com/${githubConfig.username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group self-start sm:self-auto font-mono tracking-[-0.5px] border border-dashed border-neutral-300 dark:border-neutral-700 px-3 py-1.5 rounded-lg text-neutral-800 dark:text-neutral-200 bg-white/70 dark:bg-transparent shadow-[inset_-2px_-2px_8px_#00000008] dark:shadow-[inset_-2px_-2px_8px_#ffffff17] inline-flex items-center gap-1.5 text-xs sm:text-sm hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-[background-color,transform] duration-150 ease-out active:scale-[0.97]"
        >
          <Icon icon="hugeicons:github" className="size-4" />
          <span>@{githubConfig.username}</span>
          <Icon
            icon="hugeicons:arrow-up-right-01"
            className="size-3.5 text-neutral-500 dark:text-neutral-400 transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>

      {hasError && contributions.length === 0 ? (
        <div className="mt-6 border border-dashed border-neutral-300 dark:border-neutral-800 rounded-xl p-6 text-center text-neutral-600 dark:text-neutral-400">
          <p className="text-sm">{githubConfig.errorState.title}</p>
          <a
            href={`https://github.com/${githubConfig.username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-neutral-800 dark:text-neutral-200 underline underline-offset-4 hover:text-custom-red transition-colors duration-150"
          >
            {githubConfig.errorState.buttonText}
          </a>
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-dashed border-neutral-300 dark:border-neutral-800 bg-white/60 dark:bg-neutral-900/20 px-4 py-5 sm:px-6">
          <div className="w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden flex justify-center">
            <ActivityCalendar
              data={contributions}
              blockSize={13}
              blockMargin={3.5}
              blockRadius={3}
              fontSize={12}
              colorScheme={isDark ? "dark" : "light"}
              maxLevel={4}
              showTotalCount={false}
              showColorLegend={true}
              theme={{
                light: [
                  "#ebedf0",
                  "#9be9a8",
                  "#40c463",
                  "#30a14e",
                  "#216e39",
                ],
                dark: [
                  "#171717",
                  "#0e4429",
                  "#006d32",
                  "#26a641",
                  "#39d353",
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
                  className: "calendar-block",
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
        </div>
      )}
    </section>
  );
}
