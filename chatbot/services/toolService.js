import { tvly } from "../config/tavily.js";

export const tools = {
  async search_web({ query, maxResults = 4 }) {
    const res = await tvly.search(query, {
      searchDepth: "advanced",
      maxResults: Math.min(Math.max(1, Number(maxResults) || 4), 8)
    });

    return (res?.results || []).map(r => ({
      title: r.title,
      url: r.url,
      snippet: r.content?.slice(0, 300) || ""
    }));
  }
};
