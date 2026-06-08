import {
  activityFeed,
  recommendedBounties,
  topRewardingRepos,
  trendingBounties,
  trendingTopics,
} from "../mocks/homepageMock";

export function useHomepageData() {
  return {
    activityFeed,
    recommendedBounties,
    topRewardingRepos,
    trendingBounties,
    trendingTopics,
  };
}
