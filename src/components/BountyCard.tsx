import { ArrowUpRight, Clock, Eye } from "lucide-react";
import type { BountyCardProps } from "../mocks/homepageMock";

const currencyPrefix: Record<BountyCardProps["currency"], string> = {
  USD: "$",
  USDC: "$",
  ETH: "",
};

function formatReward(amount: number, currency: BountyCardProps["currency"]) {
  const formatted = currency === "ETH" ? amount.toFixed(2) : amount.toLocaleString();
  return `${currencyPrefix[currency]}${formatted} ${currency}`;
}

export function BountyCard({
  repoAvatar,
  repoName,
  issueTitle,
  rewardAmount,
  currency,
  difficulty,
  languages,
  createdAt,
  watchers,
}: BountyCardProps) {
  return (
    <article className="bounty-card">
      <div className="bounty-card__top">
        <img className="repo-avatar" src={repoAvatar} alt="" />
        <div>
          <p className="repo-name">{repoName}</p>
          <h3>{issueTitle}</h3>
        </div>
        <button className="icon-button" aria-label={`Open ${issueTitle}`}>
          <ArrowUpRight size={18} />
        </button>
      </div>
      <div className="bounty-card__meta">
        <strong>{formatReward(rewardAmount, currency)}</strong>
        <span>{difficulty}</span>
      </div>
      <div className="tag-row">
        {languages.map((language) => (
          <span key={language} className="tag">
            {language}
          </span>
        ))}
      </div>
      <div className="bounty-card__footer">
        <span>
          <Clock size={15} />
          {createdAt}
        </span>
        <span>
          <Eye size={15} />
          {watchers}
        </span>
      </div>
    </article>
  );
}
