import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { readVideo } from "../lib/video";

// Opens like an iris from the record button.
function Player({ video, origin, close }) {
  const dialog = useRef(null);
  const { kind, src } = readVideo(video.url);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="player"
      style={{ "--at": origin }}
      aria-label={video.title}
      onClose={close}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
    >
      {kind === "file" ? (
        <video src={video.url} controls autoPlay playsInline />
      ) : kind === "embed" ? (
        <iframe
          src={src(0)}
          title={video.title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <a className="button" href={video.url} target="_blank" rel="noopener noreferrer">
          Open {video.title}
        </a>
      )}
      <button type="button" className="round" aria-label="Close video" onClick={() => dialog.current.close()}>
        <X size={26} />
      </button>
    </dialog>
  );
}

export default Player;
