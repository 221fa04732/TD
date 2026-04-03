import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaStar, FaRegStar } from "react-icons/fa";
const BASE_URL = process.env.REACT_APP_BASE_URL;

const STAR = "h-4 w-4";

function StarRow({ value, max = 5 }) {
  const v = Math.min(max, Math.max(0, Math.round(value)));
  return (
    <span className="inline-flex items-center gap-0.5 shrink-0" aria-hidden>
      {Array.from({ length: max }, (_, i) =>
        i < v ? (
          <FaStar key={i} className={`${STAR} text-amber-500`} />
        ) : (
          <FaRegStar key={i} className={`${STAR} text-slate-300`} />
        )
      )}
    </span>
  );
}

const RatingTooltip = ({ itemId }) => {
  const [ratingDistribution, setRatingDistribution] = useState([0, 0, 0, 0, 0]);
  const [totalRatings, setTotalRatings] = useState(0);
  const [averageRating, setAverageRating] = useState(0);

  useEffect(() => {
    const fetchRatingDistribution = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/api/rating/${itemId}`);
        const distribution = response.data;
        if (!Array.isArray(distribution) || distribution.length !== 5) return;
        setRatingDistribution(distribution);

        const total = distribution.reduce((acc, count) => acc + count, 0);
        const average =
          total === 0
            ? 0
            : distribution.reduce(
                (acc, count, index) => acc + count * (index + 1),
                0
              ) / total;

        setTotalRatings(total);
        setAverageRating(Number(average.toFixed(1)));
      } catch (error) {
        console.error("Error fetching rating distribution:", error);
      }
    };

    if (itemId != null) fetchRatingDistribution();
  }, [itemId]);

  return (
    <div className="relative w-full min-w-0 group/dtl">
      <div
        className="inline-flex w-full max-w-full flex-wrap items-center gap-2 rounded-lg border border-slate-200/90 bg-white px-3 py-2 shadow-sm"
        role="img"
        aria-label={
          totalRatings === 0
            ? "No ratings yet"
            : `Average ${averageRating} out of 5, ${totalRatings} reviews`
        }
      >
        <div className="flex items-baseline gap-1 shrink-0">
          <span className="text-xl font-bold tabular-nums leading-none text-slate-800">
            {totalRatings === 0 ? "—" : averageRating}
          </span>
          <span className="text-xs font-medium text-slate-400">/ 5</span>
        </div>
        <StarRow value={totalRatings === 0 ? 0 : averageRating} />
        <span className="text-xs font-medium text-slate-500 tabular-nums border-l border-slate-200 pl-2.5">
          {totalRatings === 0 ? "No reviews" : `${totalRatings} review${totalRatings === 1 ? "" : "s"}`}
        </span>
      </div>

      {/* z-30: above normal content, below fixed header (z-50) and sidebar (z-40) */}
      <div
        className="absolute left-0 top-full z-30 mt-1 w-[min(calc(100vw-2rem),14rem)] rounded-lg border border-slate-200 bg-white p-3 shadow-lg opacity-0 invisible translate-y-0.5 pointer-events-none transition-all duration-150 group-hover/dtl:opacity-100 group-hover/dtl:visible group-hover/dtl:translate-y-0 group-hover/dtl:pointer-events-auto"
        role="tooltip"
      >
        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 mb-2">
          Breakdown
        </p>
        {totalRatings === 0 ? (
          <p className="text-sm text-slate-500">No ratings yet.</p>
        ) : (
          <>
            <p className="text-sm text-slate-700 mb-3">
              <span className="font-semibold text-slate-900">{averageRating}</span>
              <span className="text-slate-500"> / 5 average · </span>
              <span className="text-slate-400">{totalRatings} total</span>
            </p>
            <div className="space-y-1.5">
              {ratingDistribution.map((count, index) => {
                const pct =
                  totalRatings === 0
                    ? 0
                    : Math.round((count / totalRatings) * 1000) / 10;
                return (
                  <div key={index} className="flex items-center gap-2 text-[11px]">
                    <span className="w-12 shrink-0 text-slate-500 tabular-nums">{index + 1} ★</span>
                    <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden min-w-0">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-9 text-right tabular-nums text-slate-500 shrink-0">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default RatingTooltip;
