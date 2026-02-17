import RSSParser from 'rss-parser';

const MEETUP_GROUP = 'pythonhk';
const RSS_URL = `https://www.meetup.com/${MEETUP_GROUP}/events/rss/`;

export interface MeetupEvent {
  title: string;
  link: string;
  date: Date;
  description?: string;
}

const parser = new RSSParser();

export async function getUpcomingEvents(): Promise<MeetupEvent[]> {
  try {
    const feed = await parser.parseURL(RSS_URL);
    return feed.items.map((item) => ({
      title: item.title || 'Untitled Event',
      link: item.link || `https://www.meetup.com/${MEETUP_GROUP}/events/`,
      date: new Date(item.pubDate || 0),
      description: item.contentSnippet,
    }));
  } catch (error) {
    console.error('Failed to fetch Meetup events:', error);
    return [];
  }
}
