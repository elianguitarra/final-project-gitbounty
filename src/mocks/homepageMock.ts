export type Currency = "USD" | "USDC" | "ETH";
export type Difficulty = "Good First Issue" | "Medium" | "Advanced";

export interface BountyCardProps {
  id: string;
  repoName: string;
  repoAvatar: string;
  issueTitle: string;
  rewardAmount: number;
  currency: Currency;
  difficulty: Difficulty;
  languages: string[];
  createdAt: string;
  watchers: number;
}

export interface RewardingRepository {
  id: string;
  name: string;
  totalPool: number;
  currency: Currency;
}

export interface ActivityItem {
  id: string;
  actor: string;
  action: string;
  amount: number;
  repo: string;
  timeAgo: string;
}

export const trendingBounties: BountyCardProps[] = [
  {
    id: "gb-101",
    repoName: "openui/renderer",
    repoAvatar: "https://github.com/openui.png",
    issueTitle: "Improve canvas export reliability for transparent layers",
    rewardAmount: 1200,
    currency: "USDC",
    difficulty: "Advanced",
    languages: ["TypeScript", "Canvas", "Testing"],
    createdAt: "2h ago",
    watchers: 42,
  },
  {
    id: "gb-102",
    repoName: "chainkit/wallet",
    repoAvatar: "https://github.com/github.png",
    issueTitle: "Add transaction preview state for pending Base payments",
    rewardAmount: 850,
    currency: "USD",
    difficulty: "Medium",
    languages: ["React", "Web3"],
    createdAt: "4h ago",
    watchers: 31,
  },
  {
    id: "gb-103",
    repoName: "rustdesk/docs",
    repoAvatar: "https://github.com/rustdesk.png",
    issueTitle: "Document contributor payout flow for localization tasks",
    rewardAmount: 420,
    currency: "USD",
    difficulty: "Good First Issue",
    languages: ["Docs", "Rust"],
    createdAt: "7h ago",
    watchers: 18,
  },
];

export const recommendedBounties: BountyCardProps[] = [
  {
    id: "gb-201",
    repoName: "stellar-labs/escrow-kit",
    repoAvatar: "https://github.com/stellar.png",
    issueTitle: "Add refund-window edge case coverage",
    rewardAmount: 650,
    currency: "USDC",
    difficulty: "Medium",
    languages: ["Python", "Contracts"],
    createdAt: "1d ago",
    watchers: 24,
  },
  {
    id: "gb-202",
    repoName: "wasm-tools/bridge",
    repoAvatar: "https://github.com/webassembly.png",
    issueTitle: "Create fixture generator for malformed module imports",
    rewardAmount: 0.45,
    currency: "ETH",
    difficulty: "Advanced",
    languages: ["Rust", "Wasm"],
    createdAt: "2d ago",
    watchers: 37,
  },
];

export const trendingTopics = ["NextJS", "Solidity", "Wasm", "Rust", "Python", "Base", "CI"];

export const topRewardingRepos: RewardingRepository[] = [
  { id: "repo-1", name: "securebanana/bug-bounty", totalPool: 18400, currency: "USD" },
  { id: "repo-2", name: "spaceandtime/proof-sql", totalPool: 12200, currency: "USDC" },
  { id: "repo-3", name: "stellar/haven", totalPool: 5400, currency: "USDC" },
];

export const activityFeed: ActivityItem[] = [
  {
    id: "activity-1",
    actor: "@octocat",
    action: "claimed",
    amount: 500,
    repo: "react-labs/router",
    timeAgo: "12m",
  },
  {
    id: "activity-2",
    actor: "@buildbot",
    action: "opened a PR for",
    amount: 250,
    repo: "docs/payment-flow",
    timeAgo: "38m",
  },
  {
    id: "activity-3",
    actor: "@maintainer",
    action: "funded",
    amount: 900,
    repo: "api/cache-layer",
    timeAgo: "1h",
  },
];
