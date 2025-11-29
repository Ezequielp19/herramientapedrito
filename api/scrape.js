
import fetch from "node-fetch";

export default async function handler(req, res) {
  try {
    const url = req.query.url;
    if (!url) return res.status(400).json({ error: "Falta ?url=" });

    const apiUrl = `https://api.apify.com/v2/acts/apify~instagram-comment-scraper/run-sync-get-dataset-items?token=apify_api_7p9PvAeHP8G6cHn8mG1Pwgq34kxWJ5c7CKnH&input=${encodeURIComponent(JSON.stringify({
      directUrls: [url]
    }))}`;

    const response = await fetch(apiUrl);
    const data = await response.json();

    const comments = data.map(c => ({
      user: c.ownerUsername,
      comment: c.text
    }));

    return res.status(200).json({ count: comments.length, comments });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
