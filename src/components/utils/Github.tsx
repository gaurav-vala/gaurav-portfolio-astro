import { useEffect, useState } from 'react';
import { ActivityCalendar } from 'react-activity-calendar'
import { githubConfig } from './GithubConfig';
import { Icon } from '@iconify/react';


type ContributionItem = {
    date: string;
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
};

type GitHubContributionResponse = {
    date: string;
    contributionCount: number;
    contributionLevel:
    | 'NONE'
    | 'FIRST_QUARTILE'
    | 'SECOND_QUARTILE'
    | 'THIRD_QUARTILE'
    | 'FOURTH_QUARTILE';
};

// const githubConfig = {
//     username: 'gaurav-vala',
//     apiUrl: 'https://github-contributions-api.jogruber.de/v4',
//     title: 'GitHub Activity',
//     subtitle: 'contributions in the last year',
// };

function filterLastYear(contributions: ContributionItem[]): ContributionItem[] {
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

    return contributions.filter((item) => {
        const itemDate = new Date(item.date);
        return itemDate >= oneYearAgo;
    });
}

export default function Github() {
    const [contributions, setContributions] = useState<ContributionItem[]>([]);
    const [totalContributions, setTotalContributions] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    // simple theme fallback
    const theme = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';

    useEffect(() => {
        async function fetchData() {
            try {
                setIsLoading(true);
                const response = await fetch(`https://github-contributions-api.deno.dev/${githubConfig.username}.json`);

                const data = await response.json();
                if (data?.contributions && Array.isArray(data.contributions)) {
                    const flattenedContributions = data.contributions.flat();

                    const contributionLevelMap = {
                        NONE: 0,
                        FIRST_QUARTILE: 1,
                        SECOND_QUARTILE: 2,
                        THIRD_QUARTILE: 3,
                        FOURTH_QUARTILE: 4,
                    };
                    const validContributions = flattenedContributions.filter(
                        (item: unknown): item is GitHubContributionResponse =>
                            typeof item === 'object' &&
                            item !== null &&
                            'date' in item &&
                            'contributionCount' in item &&
                            'contributionLevel' in item,
                    )
                        .map((item: GitHubContributionResponse) => ({
                            date: item.date,
                            count: item.contributionCount || 0,
                            level:
                                contributionLevelMap[
                                item.contributionLevel as keyof typeof contributionLevelMap
                                ] || 0,
                        }));

                    if (validContributions.length > 0) {
                        // Calculate total contributions
                        const total = validContributions.reduce(
                            (sum: any, item: any) => sum + item.count,
                            0,
                        );
                        setTotalContributions(total);

                        // Filter to show only the past year
                        const filteredContributions = filterLastYear(validContributions);
                        // console.log("FINAL DATA", filteredContributions.slice(0, 5));

                        setContributions(filteredContributions);
                    } else {
                        setHasError(true);
                    }
                } else {
                    setHasError(true);
                }
            } catch (err) {
                console.error(err);
                setHasError(true);
            } finally {
                setIsLoading(false);
            }
        }


        fetchData();
    }, []);

    return (
        <section className='py-6 lg:py-10'>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-custom-red text-4xl italic tracking-tighter font-bold">
                            {githubConfig.title}
                        </h2>
                        <p className="text-muted-foreground text-sm">
                            <b>{githubConfig.username}</b>&apos;s {githubConfig.subtitle}
                        </p>
                        {!isLoading && !hasError && totalContributions > 0 && (
                            <p className="text-neutral-600 mt-1 text-sm font-medium">
                                Total:{' '}
                                <span className="font-black">
                                    {totalContributions.toLocaleString()}
                                </span>{' '}
                                contributions
                            </p>
                        )}
                    </div>
                </div>

                {/* Content */}
                {isLoading ? (
                    <div className="flex items-center justify-center py-16">
                        <div className="text-center">
                            <div className="border-primary mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-t-transparent"></div>
                            <p className="text-muted-foreground text-sm">
                                {githubConfig.loadingState.description}
                            </p>
                        </div>
                    </div>
                ) : hasError || contributions.length === 0 ? (
                    <div className="text-muted-foreground border-border rounded-xl border-2 border-dashed p-8 text-center">
                        <div className="bg-muted mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full">
                            <Icon icon="lineicons:github" className="h-8 w-8" />
                        </div>
                        <p className="mb-2 font-medium">{githubConfig.errorState.title}</p>
                        <p className="mb-4 text-sm">
                            {githubConfig.errorState.description}
                        </p>
                        <button >
                            <a
                                href={`https://github.com/${githubConfig.username}`}
                                className="inline-flex items-center gap-2"
                            >
                                <Icon icon="lineicons:github" className="h-8 w-8" />
                                {githubConfig.errorState.buttonText}
                            </a>
                        </button>
                    </div>
                ) : (
                    <div className="relative overflow-hidden">
                        <div className="bg-neutral-800/20 relative rounded-lg border border-dashed border-black/20 p-4 backdrop-blur-sm dark:border-white/10">
                            <div className="w-full overflow-x-auto py-1">
                                <ActivityCalendar
                                    data={contributions}
                                    blockSize={12}
                                    blockMargin={4}
                                    fontSize={githubConfig.fontSize}
                                    colorScheme={theme === 'dark' ? 'dark' : 'light'}
                                    maxLevel={githubConfig.maxLevel}
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}