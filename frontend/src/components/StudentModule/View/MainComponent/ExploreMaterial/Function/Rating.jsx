import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { FaStar, FaRegStar } from "react-icons/fa";
const BASE_URL = process.env.REACT_APP_BASE_URL;

async function submitRatingRequest({ itemId, username, ratingNum, hadExisting }) {
  const payload = {
    itemId,
    username,
    rating: ratingNum,
  };
  if (hadExisting) {
    const pathUser = encodeURIComponent(String(username));
    return axios.put(`${BASE_URL}/api/rating/${itemId}/${pathUser}`, {
      rating: ratingNum,
    });
  }
  try {
    return await axios.post(`${BASE_URL}/api/rating`, payload);
  } catch (err) {
    const msg = err.response?.data?.message || "";
    if (err.response?.status === 400 && /already rated/i.test(msg)) {
      const pathUser = encodeURIComponent(String(username));
      return axios.put(`${BASE_URL}/api/rating/${itemId}/${pathUser}`, {
        rating: ratingNum,
      });
    }
    throw err;
  }
}

const Rating = ({ item, username, onRated }) => {
  const [existingRating, setExistingRating] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState(null);
  const [hover, setHover] = useState(null);

  const loadExisting = useCallback(async () => {
    if (item == null || !username) {
      setExistingRating(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const pathUser = encodeURIComponent(String(username));
      const res = await axios.get(
        `${BASE_URL}/api/fetch-rating/${item}/${pathUser}`,
        { validateStatus: (s) => (s >= 200 && s < 300) || s === 404 }
      );
      if (res.status === 404) {
        setExistingRating(null);
      } else {
        const r = res.data?.rating;
        setExistingRating(r != null ? Number(r) : null);
      }
    } catch {
      setExistingRating(null);
    } finally {
      setLoading(false);
    }
  }, [item, username]);

  useEffect(() => {
    loadExisting();
  }, [loadExisting]);

  const pickRating = async (value) => {
    const ratingNum = Number(value);
    if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      setError("Choose 1–5.");
      return;
    }
    setSubmitting(true);
    setError(null);
    const wasUpdate = existingRating != null;
    try {
      await submitRatingRequest({
        itemId: item,
        username,
        ratingNum,
        hadExisting: wasUpdate,
      });
      setExistingRating(ratingNum);
      setFeedback(wasUpdate ? "Updated" : "Saved");
      onRated?.();
      setTimeout(() => setFeedback(""), 2500);
    } catch (err) {
      const apiMsg = err.response?.data?.message || err.response?.data?.error;
      setError(
        typeof apiMsg === "string"
          ? apiMsg
          : err.message || "Could not save rating."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const shown = hover ?? existingRating ?? 0;

  return (
    <div className="flex flex-col gap-1.5 min-w-0 w-full max-w-md">
      {loading ? (
        <span className="inline-block h-10 w-44 max-w-full rounded-lg bg-slate-100 animate-pulse" />
      ) : (
        <>
          <div
            className="inline-flex w-fit max-w-full items-center gap-0.5 rounded-lg border border-slate-200/90 bg-white px-2 py-1.5 shadow-sm"
            role="group"
            aria-label="Your rating, 1 to 5 stars"
          >
            {[1, 2, 3, 4, 5].map((n) => {
              const active = n <= shown;
              return (
                <button
                  key={n}
                  type="button"
                  disabled={submitting}
                  onMouseEnter={() => setHover(n)}
                  onMouseLeave={() => setHover(null)}
                  onClick={() => pickRating(n)}
                  className="rounded-md p-0.5 text-slate-400 transition hover:text-amber-500 hover:bg-amber-50 disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/50"
                >
                  {active ? (
                    <FaStar className="h-5 w-5 text-amber-500" />
                  ) : (
                    <FaRegStar className="h-5 w-5 text-slate-300" />
                  )}
                </button>
              );
            })}
          </div>
          {feedback ? (
            <span className="text-xs font-medium text-emerald-600">{feedback}</span>
          ) : null}
          {error ? (
            <span className="text-xs text-red-600 leading-snug">{error}</span>
          ) : null}
        </>
      )}
    </div>
  );
};

export default Rating;
