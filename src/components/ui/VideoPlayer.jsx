import ReactPlayer from "react-player";

export default function VideoPlayer({ url, autoplay = false }) {
  return (
    <div className="relative w-full aspect-video bg-charcoal-800">
      <ReactPlayer
        url={url}
        width="100%"
        height="100%"
        playing={autoplay}
        muted={autoplay}
        loop={autoplay}
        controls={!autoplay}
        playsinline
      />
    </div>
  );
}
