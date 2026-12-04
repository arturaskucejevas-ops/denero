import data from '../data/videos.json';

export type Video = (typeof data.videos)[number] & { featured?: number; note?: string };
export const videos = data.videos as Video[];
export const topics = data.topics;
export const tutorialsPath = '/apskaita/pamokos/';
export const videoPath = (v: Video) => `${tutorialsPath}${v.slug}/`;
export const thumb = (v: Video) => `https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg`;
export const watchUrl = (v: Video) => (v.short ? `https://www.youtube.com/shorts/${v.youtube}` : `https://www.youtube.com/watch?v=${v.youtube}`);
export const embedUrl = (v: Video) => `https://www.youtube-nocookie.com/embed/${v.youtube}`;
/** ISO 8601 (PT41S, PT1M) → „0:41“ */
export const humanDuration = (iso: string) => {
  const m = /PT(?:(\d+)M)?(?:(\d+)S)?/.exec(iso);
  const min = Number(m?.[1] ?? 0), sec = Number(m?.[2] ?? 0);
  return `${min}:${String(sec).padStart(2, '0')}`;
};
export const featuredVideos = () => videos.filter((v) => v.featured).sort((a, b) => (a.featured! - b.featured!));
export const videoLd = (v: Video, site: URL) => ({
  '@context': 'https://schema.org', '@type': 'VideoObject',
  name: v.title, description: v.lead, inLanguage: 'lt',
  thumbnailUrl: [thumb(v)], uploadDate: `${v.date}T09:00:00+02:00`, duration: v.duration,
  contentUrl: watchUrl(v), embedUrl: `https://www.youtube.com/embed/${v.youtube}`,
  url: new URL(videoPath(v), site).href,
  publisher: { '@type': 'Organization', name: 'DENERO, MB', url: site.href, logo: { '@type': 'ImageObject', url: new URL('/brand/denero-logo-email.png', site).href } },
});
