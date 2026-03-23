import express from 'express';
import cors from 'cors';
import { parseStringPromise } from 'xml2js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.post('/api/scan', async (req, res) => {
  const { channelUrl } = req.body;

  if (!channelUrl) {
    return res.status(400).json({ error: 'channelUrl is required' });
  }

  try {
    // Extract channel identifier from URL
    let feedUrl;
    const urlStr = channelUrl.trim();

    if (urlStr.includes('/channel/')) {
      const channelId = urlStr.split('/channel/')[1].split('/')[0].split('?')[0];
      feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
    } else if (urlStr.includes('/@')) {
      const handle = urlStr.split('/@')[1].split('/')[0].split('?')[0];
      // Fetch the channel page to resolve handle to channel ID
      const pageRes = await fetch(`https://www.youtube.com/@${handle}`);
      const pageText = await pageRes.text();
      const channelIdMatch = pageText.match(/channel_id=([^"&]+)/);
      if (channelIdMatch) {
        feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelIdMatch[1]}`;
      } else {
        return res.status(404).json({ error: 'Could not resolve channel handle' });
      }
    } else if (urlStr.includes('/c/') || urlStr.includes('/user/')) {
      const pageRes = await fetch(urlStr);
      const pageText = await pageRes.text();
      const channelIdMatch = pageText.match(/channel_id=([^"&]+)/);
      if (channelIdMatch) {
        feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelIdMatch[1]}`;
      } else {
        return res.status(404).json({ error: 'Could not resolve channel URL' });
      }
    } else {
      // Assume it's a channel ID directly
      feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${urlStr}`;
    }

    // Fetch RSS feed
    const feedRes = await fetch(feedUrl);
    if (!feedRes.ok) {
      return res.status(feedRes.status).json({ error: 'Failed to fetch RSS feed' });
    }

    const xml = await feedRes.text();
    const result = await parseStringPromise(xml);

    const feed = result.feed;
    const channelTitle = feed.title?.[0] || 'Unknown Channel';
    const channelAuthor = feed.author?.[0]?.name?.[0] || channelTitle;

    const videos = (feed.entry || []).map((entry) => ({
      id: entry['yt:videoId']?.[0] || '',
      title: entry.title?.[0] || '',
      link: entry.link?.[0]?.$?.href || '',
      published: entry.published?.[0] || '',
      updated: entry.updated?.[0] || '',
      thumbnail: `https://i.ytimg.com/vi/${entry['yt:videoId']?.[0]}/mqdefault.jpg`,
      description: entry['media:group']?.[0]?.['media:description']?.[0] || '',
      views: entry['media:group']?.[0]?.['media:community']?.[0]?.['media:statistics']?.[0]?.$?.views || '0',
    }));

    res.json({
      channel: {
        title: channelTitle,
        author: channelAuthor,
      },
      videos,
    });
  } catch (err) {
    console.error('Scan error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
