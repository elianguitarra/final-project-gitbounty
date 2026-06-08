import { Activity, Flame, Trophy } from "lucide-react";
import type { ActivityItem, RewardingRepository } from "../mocks/homepageMock";

interface DiscoverySidebarProps {
  topics: string[];
  repositories: RewardingRepository[];
  activity: ActivityItem[];
}

export function DiscoverySidebar({ topics, repositories, activity }: DiscoverySidebarProps) {
  return (
    <aside className="sidebar">
      <section className="sidebar-section">
        <div className="section-title">
          <Flame size={17} />
          <h2>Trending Topics</h2>
        </div>
        <div className="topic-grid">
          {topics.map((topic) => (
            <button key={topic} className="topic-pill">
              #{topic}
            </button>
          ))}
        </div>
      </section>

      <section className="sidebar-section">
        <div className="section-title">
          <Trophy size={17} />
          <h2>Top Rewarding Repos</h2>
        </div>
        <ol className="repo-list">
          {repositories.map((repo) => (
            <li key={repo.id}>
              <span>{repo.name}</span>
              <strong>${repo.totalPool.toLocaleString()} {repo.currency}</strong>
            </li>
          ))}
        </ol>
      </section>

      <section className="sidebar-section">
        <div className="section-title">
          <Activity size={17} />
          <h2>Activity Feed</h2>
        </div>
        <div className="activity-list">
          {activity.map((item) => (
            <div key={item.id} className="activity-item">
              <p>
                <strong>{item.actor}</strong> {item.action} a ${item.amount} bounty on {item.repo}
              </p>
              <span>{item.timeAgo}</span>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}
