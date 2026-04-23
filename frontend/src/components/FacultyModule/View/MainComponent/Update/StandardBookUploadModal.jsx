import { useEffect, useState } from "react";

// const BOOKS_API = "http://127.0.0.1:8000";
const BOOKS_API = "http://192.168.10.202:8000";
const BASE_URL = process.env.REACT_APP_BASE_URL;

export default function StandardBookUploadModal({ open, onClose, classroomId }) {
  const [books, setBooks] = useState([]);
  const [selectedBookId, setSelectedBookId] = useState("");
  const [error, setError] = useState("");

  const [pdfFile, setPdfFile] = useState(null);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [uploadPdfMsg, setUploadPdfMsg] = useState("");

  const [bulkImgFiles, setBulkImgFiles] = useState(null);
  const [uploadingBulk, setUploadingBulk] = useState(false);
  const [bulkMsg, setBulkMsg] = useState("");

  const [imgFile, setImgFile] = useState(null);
  const [imgTitle, setImgTitle] = useState("");
  const [imgFigureRef, setImgFigureRef] = useState("");
  const [uploadingImg, setUploadingImg] = useState(false);
  const [uploadImgMsg, setUploadImgMsg] = useState("");

  const fetchBooks = async () => {
    try {
      const r = await fetch(`${BOOKS_API}/api/books`);
      const data = await r.json();
      setBooks(data.books || []);
      if (data.books?.length) {
        setSelectedBookId((prev) => prev || data.books[0].id);
      }
    } catch (e) {
      setError("Failed to load books");
    }
  };

  const assign_standard_book = async (book_id, title) => {
    try {
      const res = await fetch(`${BASE_URL}/api/faculty/standardBook/assign`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          book_id: book_id,
          classroomId: classroomId,
          book_name: title
        }),
      });
    } 
    catch (e) {
      setError("Failed to assign standard book");
    }
  }

  useEffect(() => {
    if (!open) return;
    setError("");
    fetchBooks();
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  const handlePdfUpload = async (e) => {
    e.preventDefault();
    if (!pdfFile) return;
    setUploadingPdf(true);
    setUploadPdfMsg("");
    setError("");
    const form = new FormData();
    form.append("file", pdfFile);
    try {
      const res = await fetch(`${BOOKS_API}/api/books/upload`, {
        method: "POST",
        body: form,
      });
      const data = await res.json();
      await assign_standard_book(data.book_id, data.title);
      if (!res.ok) throw new Error(data.detail || "Upload failed");
      setUploadPdfMsg(data.message || "PDF uploaded. Add images below.");
      setPdfFile(null);
      await fetchBooks();
      if (data.book_id) setSelectedBookId(data.book_id);
    } catch (err) {
      setError(err.message || "Upload failed");
    } finally {
      setUploadingPdf(false);
    }
  };

  const handleBulkImageUpload = async (e) => {
    e.preventDefault();
    if (!selectedBookId || !bulkImgFiles?.length) {
      setBulkMsg("Select a book and choose one or more image files.");
      return;
    }
    setUploadingBulk(true);
    setBulkMsg("");
    const form = new FormData();
    for (let i = 0; i < bulkImgFiles.length; i++) {
      form.append("files", bulkImgFiles[i]);
    }
    try {
      const res = await fetch(
        `${BOOKS_API}/api/books/${selectedBookId}/images/bulk`,
        {
          method: "POST",
          body: form,
        }
      );
      const data = await res.json();
      if (!res.ok)
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : data.detail?.message || "Bulk upload failed"
        );
      const { added = 0, failed = 0, errors = [] } = data;
      let text = `Added ${added} image(s).`;
      if (failed > 0) {
        text += ` ${failed} failed.`;
        if (errors.length) {
          text +=
            " " +
            errors.map((x) => `${x.filename}: ${x.reason}`).join(" · ");
        }
      } else {
        text += " Go to Ask to query, or add more files.";
      }
      setBulkMsg(text);
      setBulkImgFiles(null);
      const bulkInput = document.getElementById("standard-book-bulk-image-input");
      if (bulkInput) bulkInput.value = "";
    } catch (err) {
      setBulkMsg(err.message || "Bulk upload failed");
    } finally {
      setUploadingBulk(false);
    }
  };

  const handleImageUpload = async (e) => {
    e.preventDefault();
    if (
      !selectedBookId ||
      !imgFile ||
      !imgTitle.trim() ||
      !imgFigureRef.trim()
    ) {
      setUploadImgMsg(
        "Select a book, choose an image, enter a title, and the figure label as printed in the book (e.g. Fig. 2.1)."
      );
      return;
    }
    setUploadingImg(true);
    setUploadImgMsg("");
    const form = new FormData();
    form.append("file", imgFile);
    form.append("title", imgTitle.trim());
    form.append("figure_ref", imgFigureRef.trim());
    try {
      const res = await fetch(
        `${BOOKS_API}/api/books/${selectedBookId}/images`,
        { method: "POST", body: form }
      );
      const data = await res.json();
      if (!res.ok)
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : data.detail?.message || "Upload failed"
        );
      setUploadImgMsg(
        'Image added. Add more or click "Done adding images", then go to Ask to query.'
      );
      setImgFile(null);
      setImgTitle("");
      setImgFigureRef("");
    } catch (err) {
      setUploadImgMsg(err.message || "Failed to add image");
    } finally {
      setUploadingImg(false);
    }
  };

  const handleDoneImages = async () => {
    if (!selectedBookId) return;
    try {
      await fetch(`${BOOKS_API}/api/books/${selectedBookId}/images/done`, {
        method: "POST",
      });
      setUploadImgMsg("Done. Go to Ask to ask questions.");
    } catch (_) {}
  };

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 hover:border-slate-400 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-indigo-700";

  const labelClass = "block text-sm font-semibold text-slate-700 mb-1.5";

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="standard-book-upload-title"
        className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex shrink-0 items-center justify-center border-b border-slate-200 bg-gradient-to-r from-amber-100/90 via-amber-50 to-indigo-50 py-3.5 px-12">
          <h2
            id="standard-book-upload-title"
            className="text-lg font-bold text-blue-700 sm:text-xl"
          >
            Standard book upload
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="absolute flex justify-center items-center bg-gray-200 right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-white/80 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            aria-label="Close"
          >
            <span className="text-xl flex items-center justify-center font-bold text-red-500">×</span>
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
          <p className="mb-6 text-sm leading-relaxed text-slate-600">
            Upload a PDF, then add figures: either many at once (filename encodes figure label and title) or one-by-one below. At query time we match images using your question plus retrieved text.
          </p>

          {error && (
            <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
              {error}
            </div>
          )}

          <section className="mb-8 rounded-xl border border-slate-200 bg-slate-50/80 p-5">
            <h3 className="mb-4 text-base font-bold text-slate-800">
              1. Upload PDF textbook
            </h3>
            <form onSubmit={handlePdfUpload} className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="min-w-0 flex-1">
                <label className={labelClass}>PDF file</label>
                <input
                  type="file"
                  accept=".pdf"
                  className={inputClass}
                  onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                />
              </div>
              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={!pdfFile || uploadingPdf}
              >
                {uploadingPdf ? "Processing…" : "Upload PDF"}
              </button>
            </form>
            {uploadPdfMsg && (
              <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900">
                {uploadPdfMsg}
              </div>
            )}
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-4 text-base font-bold text-slate-800">2. Add images</h3>
            <div className="mb-6">
              <label className={labelClass}>Book</label>
              <select
                value={selectedBookId}
                onChange={(e) => setSelectedBookId(e.target.value)}
                className="w-full max-w-md rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-800 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              >
                <option value="">Select a book</option>
                {books.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title || b.id}
                  </option>
                ))}
              </select>
            </div>

            <h4 className="mb-2 text-sm font-bold text-slate-800">
              Bulk upload (recommended)
            </h4>
            <p className="mb-4 text-xs leading-relaxed text-slate-500 sm:text-sm">
              Name each file like:{" "}
              <code className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">
                Figure 1.1 (Short title here).png
              </code>{" "}
              — text before the parentheses is the figure label (as in the book); text inside is the image title.
            </p>
            <form onSubmit={handleBulkImageUpload} className="space-y-4">
              <div>
                <label className={labelClass}>Image files</label>
                <input
                  id="standard-book-bulk-image-input"
                  type="file"
                  accept=".jpg,.jpeg,.png,.gif,.webp"
                  multiple
                  className={inputClass}
                  onChange={(e) => setBulkImgFiles(e.target.files)}
                />
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={!selectedBookId || !bulkImgFiles?.length || uploadingBulk}
                >
                  {uploadingBulk ? "Uploading…" : "Upload all"}
                </button>
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-200 disabled:cursor-not-allowed disabled:opacity-50"
                  onClick={handleDoneImages}
                  disabled={!selectedBookId}
                >
                  Done adding images
                </button>
              </div>
            </form>
            {bulkMsg && (
              <div
                className={
                  bulkMsg.includes("failed") || bulkMsg.startsWith("Select")
                    ? "mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-900"
                    : "mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900"
                }
              >
                {bulkMsg}
              </div>
            )}

            <h4 className="mb-4 mt-8 text-sm font-bold text-slate-800">
              Or one at a time
            </h4>
            <form onSubmit={handleImageUpload} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Image file</label>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.gif,.webp"
                    className={inputClass}
                    onChange={(e) => setImgFile(e.target.files?.[0] || null)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Neural network diagram"
                    value={imgTitle}
                    onChange={(e) => setImgTitle(e.target.value)}
                    required
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className={labelClass}>Figure reference</label>
                <input
                  type="text"
                  placeholder="e.g. Fig. 2.1, Figure 3.2a, 3.1(b)"
                  value={imgFigureRef}
                  onChange={(e) => setImgFigureRef(e.target.value)}
                  required
                  className={inputClass}
                />
                <p className="mt-1.5 text-xs text-slate-500">
                  Use the same label as in the textbook so retrieval can align with passages that mention this figure.
                </p>
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={
                  !selectedBookId ||
                  !imgFile ||
                  !imgTitle.trim() ||
                  !imgFigureRef.trim() ||
                  uploadingImg
                }
              >
                {uploadingImg ? "Adding…" : "Add image"}
              </button>
            </form>
            {uploadImgMsg && (
              <div
                className={
                  uploadImgMsg.startsWith("Image added") || uploadImgMsg.includes("Done")
                    ? "mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900"
                    : "mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-900"
                }
              >
                {uploadImgMsg}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
