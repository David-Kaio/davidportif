import { useState } from "react";

const qualities = ["maxresdefault", "sddefault", "hqdefault", "mqdefault"];

export default function YouTubePoster({ id }: { id: string }) {
  const [quality, setQuality] = useState(0);
  const fallback = () => setQuality(current => Math.min(current + 1, qualities.length - 1));
  return (
    <img className="film-poster" alt="" loading="lazy" decoding="async"
      src={`https://i.ytimg.com/vi/${id}/${qualities[quality]}.jpg`}
      onError={fallback}
      onLoad={event => {
        // YouTube sometimes returns a tiny placeholder for missing high-resolution thumbnails.
        if (event.currentTarget.naturalWidth < 200 && quality < qualities.length - 1) fallback();
      }}/>
  );
}
