export type YouTubeVideo = {
  youtube_video_id: string;
  title: string;
  description: string;
  thumbnail_url: string;
  upload_date: string;
  duration_seconds: number;
};

export function youtubeVideoEmbedUrl(id: string) {
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=0&rel=0&playsinline=1&cc_lang_pref=en`;
}

export function getYouTubeVideoSchema(video: YouTubeVideo, articleUrl: string) {
  return {
    "@type": "VideoObject", "@id": `${articleUrl}#video`,
    name: video.title, description: video.description,
    thumbnailUrl: [video.thumbnail_url], uploadDate: video.upload_date,
    duration: `PT${video.duration_seconds}S`,
    embedUrl: youtubeVideoEmbedUrl(video.youtube_video_id),
    url: `https://www.youtube.com/watch?v=${video.youtube_video_id}`,
    inLanguage: "en", isPartOf: { "@id": `${articleUrl}#article` },
    publisher: { "@type": "Organization", name: "Black Scarab", url: "https://www.blackscarab.ai" },
  };
}
