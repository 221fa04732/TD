/** Build embed URL with optional start time (seconds). */
export function buildYouTubeEmbedUrl(rawUrl, startSeconds = 0) {
  if (!rawUrl || typeof rawUrl !== "string") return rawUrl;
  let videoId = "";
  if (rawUrl.includes("youtu.be/")) {
    videoId = rawUrl.split("youtu.be/")[1].split(/[?#]/)[0];
  } else if (rawUrl.includes("youtube.com")) {
    try {
      const u = new URL(rawUrl);
      videoId = u.searchParams.get("v");
      if (!videoId && rawUrl.includes("/embed/")) {
        videoId = rawUrl.split("/embed/")[1].split(/[?#]/)[0];
      }
    } catch {
      const q = rawUrl.split("?")[1];
      const params = new URLSearchParams(q || "");
      videoId = params.get("v");
    }
  }
  if (!videoId) return rawUrl;
  let embed = `https://www.youtube.com/embed/${videoId}`;
  const t = Number(startSeconds);
  if (Number.isFinite(t) && t > 0) {
    embed += `?start=${Math.floor(t)}`;
  }
  return embed;
}

/**
 * Parse timestamp-style lines from a YouTube video description into seek points.
 * Supports lines like: "0:00 Intro", "[1:30] Chapter", "01:02:03 Section"
 */
export function parseTimestampToSeconds(ts) {
  if (!ts || typeof ts !== "string") return 0;
  const clean = ts.replace(/\[/g, "").replace(/\]/g, "").trim();
  const parts = clean.split(":").map((p) => parseInt(p, 10));
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return 0;
}

/**
 * @returns {{ timeLabel: string, seconds: number, label: string }[]}
 */
export function parseYouTubeVideoIndex(description) {
  if (!description || typeof description !== "string") return [];
  const lines = description.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const items = [];
  const reLong = /^\[?(\d{1,2}:\d{2}:\d{2})\]?\s*[-–—:\s.]*\s*(.*)$/i;
  const reShort = /^\[?(\d{1,2}:\d{2})\]?\s*[-–—:\s.]*\s*(.*)$/i;

  for (const line of lines) {
    let m = line.match(reLong);
    if (!m) m = line.match(reShort);
    if (!m) continue;
    const ts = m[1].replace(/\[/g, "").replace(/\]/g, "");
    const rest = (m[2] || "").trim();
    const label = rest || `Jump to ${ts}`;
    items.push({
      timeLabel: ts,
      seconds: parseTimestampToSeconds(ts),
      label,
    });
  }
  return items;
}
