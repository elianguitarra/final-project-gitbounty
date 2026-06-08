import { Compass, Sparkles } from "lucide-react";
import { BountyCard } from "./components/BountyCard";
import { DiscoverySidebar } from "./components/DiscoverySidebar";
import { useHomepageData } from "./hooks/useHomepageData";

export default function App() {
  const { activityFeed, recommendedBounties, topRewardingRepos, trendingBounties, trendingTopics } =
    useHomepageData();

  return (
    <main className="app-shell">
      <section className="hero-band">
        <div className="hero-copy">
          <p className="eyebrow">GitBounty Explore</p>
          <h1>Discover funded open-source work before it gets crowded.</h1>
          <p>
            Browse high-reward issues, focused contributor lanes, and active repositories with real payout momentum.
          </p>
        </div>
        <button className="primary-action">
          <Compass size={18} />
          Explore Bounties
        </button>
      </section>

      <div className="layout-grid">
        <div className="feed-column">
          <section className="feed-section">
            <div className="feed-heading">
              <div>
                <p className="eyebrow">Live picks</p>
                <h2>Trending Bounties</h2>
              </div>
              <Sparkles size={22} />
            </div>
            <div className="bounty-list">
              {trendingBounties.map((bounty) => (
                <BountyCard key={bounty.id} {...bounty} />
              ))}
            </div>
          </section>

          <section className="feed-section">
            <div className="feed-heading">
              <div>
                <p className="eyebrow">Based on your interests</p>
                <h2>Recommended for TypeScript, Rust, and Python</h2>
              </div>
            </div>
            <div className="bounty-list compact">
              {recommendedBounties.map((bounty) => (
                <BountyCard key={bounty.id} {...bounty} />
              ))}
            </div>
          </section>
        </div>

        <DiscoverySidebar
          topics={trendingTopics}
          repositories={topRewardingRepos}
          activity={activityFeed}
        />
      </div>
    </main>
  );
}
