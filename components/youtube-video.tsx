import { youtubeVideoEmbedUrl, type YouTubeVideo } from "@/lib/youtube-video";

export default function YouTubeVideoPlayer({ video }: { video: YouTubeVideo }) {
  return <figure className="mb-9 mt-7" aria-label={video.title}>
    <div className="aspect-video min-h-[200px] w-full overflow-hidden rounded-lg bg-[#101a24]">
      <iframe
        src={youtubeVideoEmbedUrl(video.youtube_video_id)}
        title={video.title}
        width="960" height="540"
        className="h-full min-h-[200px] w-full border-0"
        loading="lazy"
        allow="encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  </figure>;
}
