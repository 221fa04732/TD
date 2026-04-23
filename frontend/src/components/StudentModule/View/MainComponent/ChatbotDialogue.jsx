import * as React from 'react';
import { useRef, useEffect } from 'react';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import FullscreenExitIcon from '@mui/icons-material/FullscreenExit';
import { FaRobot  } from "react-icons/fa";
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
const BASE_URL = process.env.REACT_APP_BASE_URL;

// const RAG_API = 'http://192.168.10.202:8000';
const RAG_API = 'http://127.0.0.1:8000';

function ragImageUrl(imagePath) {
  if (!imagePath) return '';
  const path = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
  return `${RAG_API}${path}`;
}

/** Chat vs RAG on user queries only (`source`: 'ask' | 'rag' on new messages). */
function resolveQuerySource(chat) {
  if (chat.system !== 'user') return null;
  if (chat.source === 'rag' || chat.source === 'ask') return chat.source;
  return null;
}

/** Shown only on user (query) bubbles: top strip, right-aligned — **RAG** (amber) or **Chat** (white on blue). */
function QuerySourceBadge({ source }) {
  if (!source) return null;
  const isRag = source === 'rag';
  return (
    <span
      className={`inline-flex shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
        isRag ? 'bg-amber-300 text-amber-950 shadow-sm' : 'bg-white/25 text-white ring-1 ring-white/40'
      }`}
    >
      {isRag ? 'RAG' : 'Chat'}
    </span>
  );
}

/** Headings in API markdown default to huge; keep image explanations body-sized. */
const imageExplanationMarkdownComponents = {
  p: ({ children }) => (
    <p className="mb-2 whitespace-pre-wrap last:mb-0">{children}</p>
  ),
  strong: ({ children }) => <strong className="font-semibold text-slate-900">{children}</strong>,
  ul: ({ children }) => <ul className="mb-2 list-disc space-y-1 pl-5">{children}</ul>,
  ol: ({ children }) => <ol className="mb-2 list-decimal space-y-1 pl-5">{children}</ol>,
  li: ({ children }) => <li className="leading-snug">{children}</li>,
  h1: ({ children }) => (
    <h4 className="mb-1.5 mt-3 text-sm font-semibold leading-snug text-slate-900 first:mt-0">{children}</h4>
  ),
  h2: ({ children }) => (
    <h4 className="mb-1.5 mt-3 text-sm font-semibold leading-snug text-slate-900 first:mt-0">{children}</h4>
  ),
  h3: ({ children }) => (
    <h4 className="mb-1.5 mt-2 text-sm font-semibold leading-snug text-slate-900 first:mt-0">{children}</h4>
  ),
  h4: ({ children }) => (
    <h4 className="mb-1.5 mt-2 text-sm font-semibold leading-snug text-slate-900 first:mt-0">{children}</h4>
  ),
  h5: ({ children }) => (
    <h4 className="mb-1 mt-2 text-sm font-semibold leading-snug text-slate-900 first:mt-0">{children}</h4>
  ),
  h6: ({ children }) => (
    <h4 className="mb-1 mt-2 text-sm font-semibold leading-snug text-slate-900 first:mt-0">{children}</h4>
  ),
};

/** Ask / generic AI bubbles: markdown (bold, lists, etc.) without oversized headings. */
const chatBubbleMarkdownComponents = {
  ...imageExplanationMarkdownComponents,
  p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
  em: ({ children }) => <em className="italic text-slate-800">{children}</em>,
  code: ({ className, children }) =>
    className ? (
      <code className={`block max-w-full overflow-x-auto rounded bg-slate-700/90 p-2 font-mono text-xs text-slate-100 ${className}`}>
        {children}
      </code>
    ) : (
      <code className="rounded bg-slate-600/20 px-1.5 py-0.5 font-mono text-[0.85em] text-slate-900">
        {children}
      </code>
    ),
  pre: ({ children }) => <pre className="mb-2 max-w-full overflow-x-auto rounded">{children}</pre>,
  blockquote: ({ children }) => (
    <blockquote className="my-2 border-l-4 border-slate-500 pl-3 text-slate-800">{children}</blockquote>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="break-words font-medium text-indigo-800 underline decoration-indigo-400 underline-offset-2 hover:text-indigo-950"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  ),
};

/** Renders the 3-column RAG block and fetches /api/image-explanation per image after load. */
function RagContentBlock({ payload, bookId }) {
  const question = payload.question ?? '';
  const images = payload.images ?? [];
  const startedRef = useRef(new Set());
  const [explByIdx, setExplByIdx] = React.useState({});

  const startFetchExplanation = React.useCallback(
    (idx, img) => {
      if (!bookId || !question) {
        setExplByIdx((prev) => ({
          ...prev,
          [idx]: { status: 'error', message: 'Missing book or question for this reply.' },
        }));
        return;
      }
      if (startedRef.current.has(idx)) return;
      startedRef.current.add(idx);
      setExplByIdx((prev) => ({ ...prev, [idx]: { status: 'loading' } }));
      axios
        .post(`${RAG_API}/api/image-explanation`, {
          book_id: bookId,
          question,
          image_path: img.image_path,
          title: img.title || '',
        })
        .then((res) => {
          setExplByIdx((prev) => ({
            ...prev,
            [idx]: { status: 'done', text: res.data.explanation ?? '' },
          }));
        })
        .catch((e) => {
          const detail = e.response?.data?.detail ?? e.message ?? 'Failed to load explanation';
          setExplByIdx((prev) => ({
            ...prev,
            [idx]: {
              status: 'error',
              message: typeof detail === 'string' ? detail : 'Failed to load explanation',
            },
          }));
        });
    },
    [bookId, question]
  );

  const onImageReady = (idx, img) => () => {
    startFetchExplanation(idx, img);
  };

  return (
    <div className="w-full max-w-full rounded-xl border border-indigo-200 bg-gradient-to-br from-slate-50 to-indigo-50/40 p-3 shadow-sm">
      <div className="flex w-full min-w-0 flex-col gap-4 lg:flex-row lg:items-start lg:gap-6">
        {/* Text explanation — left column on large screens */}
        <div className="min-w-0 border-b border-indigo-100 pb-4 lg:max-w-md lg:flex-shrink-0 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-5 xl:max-w-lg">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-indigo-700">
            Text explanation
          </div>
          <div className="text-sm leading-relaxed text-slate-800 [&_strong]:font-semibold [&_strong]:text-slate-900">
            <ReactMarkdown
              components={{
                p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                ul: ({ children }) => <ul className="mb-2 list-disc space-y-1 pl-5">{children}</ul>,
                ol: ({ children }) => <ol className="mb-2 list-decimal space-y-1 pl-5">{children}</ol>,
                li: ({ children }) => <li className="leading-snug">{children}</li>,
              }}
            >
              {payload.answer || '_No answer text._'}
            </ReactMarkdown>
          </div>
          {payload.text_sections?.length > 0 && (
            <details className="mt-3 rounded-lg border border-slate-200 bg-white/80 p-2 text-xs text-slate-600">
              <summary className="cursor-pointer font-medium text-slate-700">
                Source passages ({payload.text_sections.length})
              </summary>
              <ul className="mt-2 max-h-40 space-y-2 overflow-y-auto">
                {payload.text_sections.map((sec, i) => (
                  <li key={i} className="border-l-2 border-indigo-300 pl-2">
                    {sec.page_number != null && (
                      <span className="font-semibold text-indigo-700">p. {sec.page_number}</span>
                    )}
                    {sec.section && <span className="ml-1 text-slate-500">· {sec.section}</span>}
                    <p className="mt-1 whitespace-pre-wrap text-slate-600">{sec.text}</p>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>

        {/* Figure + explanation pairs — each row aligns image | explanation horizontally */}
        <div className="min-w-0 flex-1">
          {images.length ? (
            <>
              <div className="mb-3 hidden sm:grid sm:grid-cols-2 sm:gap-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
                  Figure
                </div>
                <div className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
                  Image explanation
                </div>
              </div>
              <div className="flex flex-col gap-6">
                {images.map((img, i) => {
                  const state = explByIdx[i];
                  return (
                    <div
                      key={i}
                      className="grid grid-cols-1 gap-4 border-b border-slate-200 pb-6 last:border-b-0 last:pb-0 sm:grid-cols-2 sm:items-start sm:gap-4"
                    >
                      <div className="min-w-0">
                        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-indigo-700 sm:hidden">
                          Figure
                        </div>
                        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white p-1 shadow-sm">
                          <img
                            src={ragImageUrl(img.image_path)}
                            alt={img.title || img.figure_ref || 'Figure'}
                            className="mx-auto max-h-64 w-full object-contain"
                            loading="lazy"
                            onLoad={onImageReady(i, img)}
                            onError={onImageReady(i, img)}
                          />
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-indigo-700 sm:hidden">
                          Image explanation
                        </div>
                        {state?.status === 'loading' && (
                          <p className="text-xs animate-pulse text-slate-600">Generating explanation…</p>
                        )}
                        {state?.status === 'error' && (
                          <p className="text-xs text-rose-700">{state.message}</p>
                        )}
                        {state?.status === 'done' && state.text && (
                          <div className="rounded-lg border border-indigo-100 bg-white/95 p-3 text-sm leading-relaxed text-slate-800 shadow-sm">
                            <ReactMarkdown components={imageExplanationMarkdownComponents}>
                              {state.text}
                            </ReactMarkdown>
                          </div>
                        )}
                        {state?.status === 'done' && !state.text && (
                          <p className="text-xs text-slate-500">No explanation returned.</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-500">No figures returned for this query.</p>
          )}
        </div>
      </div>
    </div>
  );
}

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    display: 'flex',
    flexDirection: 'column',
    maxHeight: '100%',
  },
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
    display: 'flex',
    flexDirection: 'column',
    flex: '1 1 auto',
    minHeight: 0,
    overflow: 'hidden',
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
    flexShrink: 0,
  },
}));

export default function ChatbotDilogue({subjectName, topicName, level, classroomId}) {
  const scrollRef = useRef(null)
  const [open, setOpen] = React.useState(false);
  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const [query, setQuery] = React.useState(`In the course of ${subjectName}, explain about ${topicName}. Assume that I am at ${level} learner.`)
  const [previousChat, setPreviousChat] = React.useState([])
  const [loader, setLoader] = React.useState(false)
  const [bookId, setBookId] = React.useState(null)

  const fetchBookId = async () => {
    if (!classroomId) {
      setBookId(null);
      return;
    }
    try {
      const res = await axios.get(`${BASE_URL}/api/faculty/standardBook/${classroomId}`);
      setBookId(res.data.result?.[0]?.book_id ?? null);
    } catch {
      setBookId(null);
    }
  };

  useEffect(() => {
    fetchBookId();
  }, [classroomId]);

  const handleRAG = async () => {
    if (query === '') {
      alert('Query field is missing');
      return;
    }
    if (!bookId) {
      alert('No textbook is linked to this classroom for RAG.');
      return;
    }

    setLoader(true);
    const question = query;

    try {
      setPreviousChat((prev) => [...prev, { msg: question, system: 'user', source: 'rag' }]);
      setQuery('');

      const res = await axios.post(`${RAG_API}/api/query`, {
        book_id: bookId,
        question,
      });

      setPreviousChat((prev) => [
        ...prev,
        {
          system: 'rag',
          source: 'rag',
          payload: {
            question,
            answer: res.data.answer ?? '',
            text_sections: res.data.text_sections ?? [],
            images: res.data.images ?? [],
          },
        },
      ]);
    } catch (e) {
      const detail =
        e.response?.data?.detail ??
        e.response?.data?.message ??
        e.message ??
        'RAG request failed';
      setPreviousChat((prev) => [
        ...prev,
        {
          system: 'ai',
          source: 'rag',
          msg: typeof detail === 'string' ? detail : 'RAG request failed',
        },
      ]);
    } finally {
      setLoader(false);
    }
  };

  const handleChat = async () => {
    if (query === '') {
        alert('Query field is missing')
        return
    }

    setLoader(true)

    try {
        setPreviousChat(prev => [
        ...prev,
        { msg: query, system: 'user', source: 'ask' }
        ])

        const res = await axios.post(`${BASE_URL}/api/student/chat`, {
            query : query,
            previousChat : previousChat
        })

        setQuery('')

        setPreviousChat(prev => [
        ...prev,
        { msg: res.data.answer, system: 'ai', source: 'ask' }
        ])
    }
    catch (e) {
        setPreviousChat(prev => [
        ...prev,
        { msg: 'server error', system: 'ai', source: 'ask' }
        ])
    }
    finally {
        setLoader(false)
    }
}


  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
    setIsFullscreen(false);
  };
  useEffect(() => {
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    });
  }, [loader, previousChat]);

  return (
    <React.Fragment>
        <button onClick={handleClickOpen} className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:opacity-90 transition shadow-md">
            <FaRobot className="text-lg" />
            <span>AI Generated Content</span>
        </button>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        fullScreen={isFullscreen}
        fullWidth
        maxWidth={isFullscreen ? false : 'md'}
        scroll="paper">
        <DialogTitle
          sx={{ m: 0, p: 2, pr: 1, flexShrink: 0 }}
          id="customized-dialog-title"
          component="div"
          className="flex items-center justify-between gap-2">
          <span className="text-base font-semibold sm:text-lg">E-learning Chatbot</span>
          <div className="flex shrink-0 items-center">
            <IconButton
              aria-label={isFullscreen ? 'Exit full screen' : 'Full screen'}
              onClick={() => setIsFullscreen((v) => !v)}
              sx={(theme) => ({ color: theme.palette.grey[600] })}>
              {isFullscreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
            </IconButton>
            <IconButton
              aria-label="close"
              onClick={handleClose}
              sx={(theme) => ({ color: theme.palette.grey[500] })}>
              <CloseIcon />
            </IconButton>
          </div>
        </DialogTitle>
        <DialogContent dividers>
            <div
              ref={scrollRef}
              className={`flex min-h-0 w-full min-w-0 flex-col gap-8 overflow-y-auto p-4 sm:min-w-[568px] ${
                isFullscreen ? 'flex-1' : 'h-64'
              }`}>
                {previousChat.length === 0 && !loader ? (
                <div className="w-full h-full flex flex-col justify-center items-center gap-1 bg-gray-300 rounded-md">
                    <div className="font-semibold">Learn with E-Learning AI Chatbot</div>
                    <div className="text-xs text-gray-600">
                    To start learning with E-learning AI chatbot, send us your first prompt.
                    </div>
                </div>
                ) : (
                <>
                    {/* CHAT MESSAGES */}
                    {previousChat.map((chat, index) => {
                      const querySrc = resolveQuerySource(chat);
                      return (
                    <div
                        key={index}
                        className={`flex w-full min-w-0 ${
                        chat.system === "user" ? "justify-end" : "justify-start"
                        }`}
                    >
                        {chat.system === "user" ? (
                        <div className="max-w-[75%] min-w-0 overflow-hidden rounded-lg rounded-br-none bg-blue-500 text-white shadow-sm">
                        {/* Tag: RAG vs Chat — only when message has source (new sends); strip sits above query text */}
                        {querySrc ? (
                          <div className="flex justify-end border-b border-white/20 px-3 py-1.5">
                            <QuerySourceBadge source={querySrc} />
                          </div>
                        ) : null}
                        <div
                          className={`px-4 text-sm whitespace-pre-wrap ${
                            querySrc ? 'pb-3 pt-2' : 'py-2.5'
                          }`}
                        >
                        {chat.msg}
                        </div>
                        </div>
                        ) : chat.system === "rag" && chat.payload ? (
                        <div className="w-full min-w-0">
                        <RagContentBlock payload={chat.payload} bookId={bookId} />
                        </div>
                        ) : (
                        <div className="max-w-[85%] min-w-0 rounded-lg bg-gray-200 px-4 py-2.5 text-sm leading-relaxed text-slate-900 rounded-bl-none [&_ul]:my-1 [&_ol]:my-1">
                          <ReactMarkdown components={chatBubbleMarkdownComponents}>
                            {typeof chat.msg === 'string' ? chat.msg : String(chat.msg ?? '')}
                          </ReactMarkdown>
                        </div>
                        )}
                    </div>
                    );
                    })}

                    {/* AI TYPING LOADER */}
                    {loader && (
                    <div className="flex justify-start">
                        <div className="bg-gray-200 text-black px-4 py-2 rounded-lg rounded-bl-none text-sm flex items-center gap-2">
                        <span className="animate-pulse">thinking..</span>
                        </div>
                    </div>
                    )}
                </>
                )}
            </div>
        </DialogContent>
        <DialogActions>
            <div className='w-full flex gap-2'>
                <input 
                  type="text" 
                  className='w-full border border-black rounded-lg px-2' 
                  value={query} onChange={(e)=>{setQuery(e.target.value)}}/>
                <button type="button" disabled={loader} onClick={handleChat} className='border border-black text-black bg-blue-300 hover:bg-blue-200 px-3 py-1.5 rounded-lg text-sm font-medium shrink-0 disabled:opacity-50 disabled:cursor-not-allowed'>
                  Chat
                </button>
                {bookId ? (
                <button type="button" disabled={loader} onClick={handleRAG} className='border border-black text-black bg-amber-300 hover:bg-amber-200 px-3 py-1.5 rounded-lg text-sm font-medium shrink-0 disabled:opacity-50 disabled:cursor-not-allowed'>
                  RAG
                </button>
                ) : null}
            </div>
          
        </DialogActions>
      </BootstrapDialog>
    </React.Fragment>
  );
}
