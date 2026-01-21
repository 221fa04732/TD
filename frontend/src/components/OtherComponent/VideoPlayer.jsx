export default function VideoPlayer({ url, onClose }) {

    const getVideoType = (url) => {
        if (url.includes("youtube.com") || url.includes("youtu.be")) {
            return "youtube";
        }
        return "mp4";
    };

    const getYouTubeEmbedUrl = (url) => {
        let videoId = "";

        if (url.includes("youtu.be")) {
            videoId = url.split("youtu.be/")[1].split("?")[0];
        } else if (url.includes("youtube.com")) {
            const params = new URLSearchParams(url.split("?")[1]);
            videoId = params.get("v");
        }

        return `https://www.youtube.com/embed/${videoId}`;
    };

  const type = getVideoType(url);

  return (
    <div onClick={(e) => e.stopPropagation()} className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center">
      <div className="relative bg-black w-[80vw] h-[70vh] rounded-lg overflow-hidden">

        {/* CLOSE */}
        <button
          onClick={(e)=>{
            e.stopPropagation(); 
            onClose()
          }}
          className="absolute top-2 right-2 z-10 bg-black/60 text-white px-2 py-1 rounded">
         ✖
        </button>

        {/* MP4 PLAYER */}
        {type === "mp4" && (
          <video
            src={url}
            controls
            autoPlay
            className="w-full h-full"
          />
        )}

        {/* YOUTUBE PLAYER */}
        {type === "youtube" && (
          <iframe
            src={getYouTubeEmbedUrl(url)}
            className="w-full h-full"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        )}
      </div>
    </div>
  );
}