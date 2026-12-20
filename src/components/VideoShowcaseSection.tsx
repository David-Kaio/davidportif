import { useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { youtubeVideos } from "@/data/youtubeVideos";
import { usePreferences } from "@/lib/preferences";
import VideoPreview from "./VideoPreview";

function videoId(input: string): string | null {
  if (/^[a-zA-Z0-9_-]{11}$/.test(input)) return input;
  try {
    const url = new URL(input);
    return url.hostname.includes("youtu.be") ? url.pathname.slice(1) :
      url.searchParams.get("v") || url.pathname.match(/\/(?:shorts|embed)\/([^/?]+)/)?.[1] || null;
  } catch { return null; }
}

export default function VideoShowcaseSection() {
  const { language } = usePreferences();
  const [page, setPage] = useState(0);
  const [active, setActive] = useState<string | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const videos = useMemo(() => {
    const seen = new Set<string>();
    return youtubeVideos.flatMap((video) => {
      const id = videoId(video.urlOrId);
      if (!id || seen.has(id)) return [];
      seen.add(id);
      return [{ id, title: video.title }];
    });
  }, []);
  const pageSize = 4;
  const pages = Math.ceil(videos.length / pageSize);
  const changePage = (next: number) => {
    setActive(null);
    setPage((next + pages) % pages);
    if (grid.current) grid.current.scrollLeft = 0;
  };
  return (
    <section className="film-showcase" aria-labelledby="film-heading">
      <div className="film-intro">
        <h2 id="film-heading">{language === "en-US" ? <>Video <mark>showcase</mark></> : <>Vitrine de <mark>Vídeos</mark></>}</h2>
        <p>{language === "en-US" ? "Video editing and motion design for social media." : "Edição de vídeo e motion design para redes sociais."}</p>
      </div>
      <div className="film-grid" ref={grid}>
        {videos.slice(page * pageSize, page * pageSize + pageSize).map((video, index) => (
          <VideoPreview key={video.id} {...video} index={page * pageSize + index} active={active === video.id}
            onActivate={() => setActive((current) => current === video.id ? null : video.id)}/>
        ))}
      </div>
      {pages > 1 && <div className="film-pagination">
        <button type="button" data-sound onClick={() => changePage(page - 1)} aria-label={language === "en-US" ? "Previous videos" : "Vídeos anteriores"}><ArrowLeft size={18}/></button>
        <div className="film-dots">{Array.from({ length: pages }, (_, index) => (
          <button type="button" key={index} className={page === index ? "selected" : ""} onClick={() => changePage(index)}
            aria-label={`${language === "en-US" ? "Video page" : "Página de vídeos"} ${index + 1}`} aria-current={page === index ? "page" : undefined}/>
        ))}</div>
        <button type="button" data-sound onClick={() => changePage(page + 1)} aria-label={language === "en-US" ? "Next videos" : "Próximos vídeos"}><ArrowRight size={18}/></button>
      </div>}
    </section>
  );
}
