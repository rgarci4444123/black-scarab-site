import catalog from "@/content/physical-ai-glossary/videos.json";
import type { GlossaryArticle, GlossaryControl } from "@/lib/glossary-publication";
import type { YouTubeVideo } from "@/lib/youtube-video";

export type GlossaryVideo = YouTubeVideo & {
  glossary_url: string;
  channel_id: string;
  privacyStatus: "public";
  embeddable: boolean;
};

export const glossaryVideoCatalog = catalog.videos as Record<string, GlossaryVideo>;
export const BLACK_SCARAB_YOUTUBE_CHANNEL = "UCYoG0I-DRTh7L643YZeVRyQ";

export function getGlossaryVideo(article: GlossaryArticle, control: GlossaryControl) {
  const id = control.youtube_video_id;
  if (!id) return null;
  const video = glossaryVideoCatalog[id];
  if (!video || video.youtube_video_id !== id || !/^[\w-]{11}$/.test(id)
    || video.privacyStatus !== "public" || !video.embeddable
    || video.channel_id !== BLACK_SCARAB_YOUTUBE_CHANNEL
    || video.glossary_url !== `https://www.blackscarab.ai/resources/physical-ai-glossary/${article.slug}`) return null;
  return video;
}
