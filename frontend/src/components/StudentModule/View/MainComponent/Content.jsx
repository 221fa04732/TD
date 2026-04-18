import { useEffect, useState } from "react"
import ErrorPage from '../../../OtherComponent/Error'
import Loader from '../../../OtherComponent/Loader'
import ChatbotDilogue from "./ChatbotDialogue";
import axios from "axios"
import { FaYoutube, FaLink  } from "react-icons/fa";
import VideoPlayer from "../../../OtherComponent/VideoPlayer";
import Rating from "./ExploreMaterial/Function/Rating";
import RatingTooltip from "./ExploreMaterial/Function/RatingTooltip";
import YouTubeVideoIndex from "./ExploreMaterial/Function/YouTubeVideoIndex";
const BASE_URL = process.env.REACT_APP_BASE_URL;

function ContentRatingBlock({ contentId, username, refreshKey, onRated }) {
  return (
    <div className="mt-3 w-full min-w-0" onClick={(e) => e.stopPropagation()}>
      <div className="rounded-lg border border-slate-200/90 bg-gradient-to-b from-slate-50/80 to-white px-3 py-2.5 shadow-sm">
        <div className="flex flex-col gap-3">
          <div className="min-w-0 w-full max-w-md">
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              Community
            </p>
            <RatingTooltip
              key={`rt-${contentId}-${refreshKey}`}
              itemId={contentId}
            />
          </div>
          <div className="border-t border-slate-200/80 pt-3 min-w-0 w-full max-w-md">
            {username?.username ? (
              <>
                <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  Your rating
                </p>
                <Rating
                  item={contentId}
                  username={username.username}
                  onRated={onRated}
                />
              </>
            ) : (
              <p className="text-sm text-slate-500">Sign in to add your rating.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Content({ subtopicId, topicName, subjectName, username, classroomId }){

    const [loader, setLoader] = useState(true)
    const [error, setError] = useState(false)
    const [content, setContent] = useState([])
    const [basicContent, setBasicContent] = useState([])
    const [intermediateContent, setIntermediateContent] = useState([]);
    const [advanceContent, setAdvanceContent] = useState([]);
    const [nptelContent, setNptelContent] = useState([]);
    const [vfstrContent, setVfstrContent] = useState([]);
    const [cdotContent, setCdotContent] = useState([]);
    const [ratingRefresh, setRatingRefresh] = useState({});

    const bumpRatingDisplay = (contentId) => {
      setRatingRefresh((r) => ({ ...r, [contentId]: (r[contentId] || 0) + 1 }));
    };


    const organizedContent = (content)=>{
        setBasicContent(content.filter(item => item.contentType === "basic"));
        setIntermediateContent(content.filter(item => item.contentType === "intermediate"));
        setAdvanceContent(content.filter(item => item.contentType === "advance"));
        setNptelContent(content.filter(item => item.contentType === "nptel"));
        setVfstrContent(content.filter(item => item.contentType === "vfstr"));
        setCdotContent(content.filter(item => item.contentType === "cdot"));
    }

    const fetchContent = async()=>{
        setLoader(true)
        setError(false)
        try{
            const res = await axios.get(`${BASE_URL}/api/student/content/${subtopicId}`)
            setContent(res.data.result)
        }
        catch(e){
            setError(true)
        }
        finally{
            setLoader(false)
        }
    }
    useEffect(()=>{
        if(subtopicId){
            fetchContent()
        }
    }, [subtopicId])

    useEffect(()=>{
        organizedContent(content)
    }, [content])

    useEffect(()=>{
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }, [])

    if(!subtopicId){
        return(<NoContent />)
    }

    if(loader){
        return(<Loader />)
    }

    if(error){
        return(<ErrorPage />)
    }

    return(<div className="flex flex-col">
        <DisplayEcontent
          basicContent={basicContent}
          intermediateContent={intermediateContent}
          advanceContent={advanceContent}
          subjectName={subjectName}
          topicName={topicName}
          username={username}
          ratingRefresh={ratingRefresh}
          bumpRatingDisplay={bumpRatingDisplay}
          classroomId={classroomId}
        />
        <DisplayNPTELandVFSTRandCdot
          nptelContent={nptelContent}
          vfstrContent={vfstrContent}
          cdotContent={cdotContent}
          username={username}
          ratingRefresh={ratingRefresh}
          bumpRatingDisplay={bumpRatingDisplay}
        />
        <TestContent />
    </div>)
}

const NoContent = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="text-center">
        <div className="text-6xl mb-4">📚</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Nothing to display yet
        </h1>
        <p className="text-gray-600 text-lg mb-8">
          Please select a subtopic from the sidebar to view its content.
        </p>
      </div>
    </div>
  );
};

const DisplayNPTELandVFSTRandCdot = ({
  nptelContent,
  vfstrContent,
  cdotContent,
  username,
  ratingRefresh,
  bumpRatingDisplay,
}) => {
  return (<div>
    <div className="bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-300 shadow-sm overflow-hidden">
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white font-semibold py-3 px-6 flex items-center gap-3 border-b border-gray-700">
        <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
        E-Content from Local Server and Faculty
      </div>
      <div className="grid grid-cols-3 divide-x divide-gray-300">
        <div className="p-0">
          <div className="bg-gradient-to-r from-slate-400 to-slate-700 text-white font-semibold py-3 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
              </svg>
              <span>NPTEL</span>
            </div>
          </div>
          <div className="px-3 py-8 flex flex-col justify-between gap-6">
            {nptelContent.length === 0 ? (<div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-28 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Content</div>
            </div>) : (<div className="w-full flex flex-col justify-start items-start gap-4">
                {nptelContent.map((content)=>(
                    <NptelCard
                      key={content.id}
                      contentId={content.id}
                      title={content.title}
                      description={content.description}
                      link={content.link}
                      level={content.level}
                      username={username}
                      refreshKey={ratingRefresh[content.id] || 0}
                      onRated={() => bumpRatingDisplay(content.id)}
                    />
                ))}
            </div>)}
          </div>
        </div>
        <div className="p-0">
          <div className="bg-gradient-to-r from-slate-400 to-slate-700 text-white font-semibold py-3 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
              </svg>
              <span>VFSTR</span>
            </div>
          </div>
          <div className="px-3 py-8 flex flex-col justify-between gap-6">
            {vfstrContent.length === 0 ? (<div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-28 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Content</div>
            </div>) : (<div className="w-full flex flex-col justify-start items-start gap-4">
                {vfstrContent.map((content)=>(
                    <VFSTRCard
                      key={content.id}
                      contentId={content.id}
                      title={content.title}
                      description={content.description}
                      link={content.link}
                      level={content.level}
                      facultyName={content.facultyName}
                      username={username}
                      refreshKey={ratingRefresh[content.id] || 0}
                      onRated={() => bumpRatingDisplay(content.id)}
                    />
                ))}
            </div>)}
          </div>
        </div>
        <div className="p-0">
          <div className="bg-gradient-to-r from-slate-400 to-slate-700 text-white font-semibold py-3 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
              </svg>
              <span>C-Dot</span>
            </div>
          </div>
          <div className="px-3 py-8 flex flex-col justify-between gap-6">
            {cdotContent.length === 0 ? (<div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-28 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Content</div>
            </div>) : (<div className="w-full flex flex-col justify-start items-start gap-4">
                {cdotContent.map((content)=>(
                    <CdotCard
                      key={content.id}
                      contentId={content.id}
                      title={content.title}
                      description={content.description}
                      link={content.link}
                      level={content.level}
                      date={content.facultyName}
                      username={username}
                      refreshKey={ratingRefresh[content.id] || 0}
                      onRated={() => bumpRatingDisplay(content.id)}
                    />
                ))}
            </div>)}
          </div>
        </div>
      </div>
    </div>
  </div>
)}

const DisplayEcontent = ({
  basicContent,
  intermediateContent,
  advanceContent,
  subjectName,
  topicName,
  username,
  ratingRefresh,
  bumpRatingDisplay,
  classroomId,
}) => {
  return (<div>
    <div className="bg-gradient-to-r from-slate-50 to-slate-100  border border-slate-300 shadow-sm overflow-hidden">
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white font-semibold py-3 px-6 flex items-center gap-3 border-b border-slate-700">
        <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
        E-Content from Internet
      </div>
      <div className="grid grid-cols-3 divide-x divide-slate-300">
        <div className="min-h-96 flex flex-col justify-start items-center">
          <div className="w-full bg-gradient-to-r from-slate-400 to-slate-700 text-white font-semibold py-3 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
              </svg>
              <span>Basic Level</span>
            </div>
          </div>
          <div className="h-full px-3 py-8 flex flex-col justify-between gap-6">
            {basicContent.length === 0 ? (<div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-28 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Content</div>
            </div>) : (<div className="w-full flex flex-col justify-start items-start gap-4">
                {basicContent.map((content)=>(
                    <EcontentCard
                      key={content.id}
                      contentId={content.id}
                      title={content.title}
                      link={content.link}
                      description={content.description}
                      username={username}
                      refreshKey={ratingRefresh[content.id] || 0}
                      onRated={() => bumpRatingDisplay(content.id)}
                    />
                ))}
            </div>)}
            {basicContent.length ? <ChatbotDilogue subjectName={subjectName} topicName={topicName} level={'basic'} classroomId={classroomId}/> : null }
          </div>
        </div>
        <div className="min-h-96 flex flex-col justify-start items-center">
          <div className="w-full bg-gradient-to-r from-slate-400 to-slate-700 text-white font-semibold py-3 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
              </svg>
              <span>Intermediate Level</span>
            </div>
          </div>
          <div className="h-full px-3 py-8 flex flex-col justify-between gap-6">
            {intermediateContent.length === 0 ? (<div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-28 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Content</div>
            </div>) : (<div className="w-full flex flex-col justify-start items-start gap-4">
                {intermediateContent.map((content)=>(
                    <EcontentCard
                      key={content.id}
                      contentId={content.id}
                      title={content.title}
                      link={content.link}
                      description={content.description}
                      username={username}
                      refreshKey={ratingRefresh[content.id] || 0}
                      onRated={() => bumpRatingDisplay(content.id)}
                    />
                ))}
            </div>)}
            { intermediateContent.length ? <ChatbotDilogue subjectName={subjectName} topicName={topicName} level={'intermediate'} classroomId={classroomId}/> : null}
          </div> 
        </div>
        <div className="min-h-96 flex flex-col justify-start items-center">
          <div className="w-full bg-gradient-to-r from-slate-400 to-slate-700 text-white font-semibold py-3 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
              </svg>
              <span>Advance Level</span>
            </div>
          </div>
          <div className="h-full px-3 py-8 flex flex-col justify-between gap-6">
            {advanceContent.length === 0 ? (<div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-28 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Content</div>
            </div>) : (<div className="w-full flex flex-col justify-start items-start gap-4">
                {advanceContent.map((content)=>(
                    <EcontentCard
                      key={content.id}
                      contentId={content.id}
                      title={content.title}
                      link={content.link}
                      description={content.description}
                      username={username}
                      refreshKey={ratingRefresh[content.id] || 0}
                      onRated={() => bumpRatingDisplay(content.id)}
                    />
                ))}
            </div>)}
            { advanceContent.length ? <ChatbotDilogue subjectName={subjectName} topicName={topicName} level={'advance'} classroomId={classroomId}/> : null }
          </div>
        </div>
      </div>
    </div>
  </div>
)}

const TestContent = ()=>{
  return (<div>
    <div className="bg-gradient-to-r from-slate-50 to-slate-100  border border-slate-300 shadow-sm overflow-hidden">
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white font-semibold py-3 px-6 flex items-center gap-3 border-b border-slate-700">
        <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
        Assigned Test For This Topic
      </div>
      <div className="w-full flex justify-center items-center p-6">
        <div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-28 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No test assign at the moment</div>
            </div>
      </div>
    </div>
  </div>
)}

const EcontentCard = ({
  contentId,
  title,
  link,
  description,
  username,
  refreshKey,
  onRated,
}) => {
  const [videoUrl, setVideoUrl] = useState(null);
  const [videoStart, setVideoStart] = useState(0);

  const isYoutube =link.includes("youtube.com") || link.includes("youtu.be");

  const openYoutube = (startSec = 0) => {
    setVideoUrl(link);
    setVideoStart(Number.isFinite(startSec) ? startSec : 0);
  };

  const handleClick = (e) => {
    e.preventDefault();

    if (isYoutube) {
      openYoutube(0);
    } 
    else {
      window.open(link, "_blank", "noopener,noreferrer");
    }
  };

  return (<div onClick={handleClick} className="w-full cursor-pointer border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
      <div className="flex flex-col items-start justify-center gap-2 no-underline">
        <div className="flex gap-2">
          {isYoutube ? (
            <FaYoutube className="text-red-600 text-xl" />
          ) : (
            <FaLink className="text-gray-600 text-lg" />
          )}
          <span className="text-blue-600 font-semibold">{title}</span>
        </div>
        <p className="text-sm text-gray-600">{description}</p>
        {isYoutube ? (
          <YouTubeVideoIndex
            description={description}
            onSeek={(sec) => openYoutube(sec)}
          />
        ) : null}
      </div>

      {/* 🎬 Custom Video Player */}
      {videoUrl && (
        <VideoPlayer
          url={videoUrl}
          startSeconds={videoStart}
          onClose={() => {
            setVideoUrl(null);
            setVideoStart(0);
          }}
        />
      )}
      <ContentRatingBlock
        contentId={contentId}
        username={username}
        refreshKey={refreshKey}
        onRated={onRated}
      />
    </div>
  );
};

const NptelCard = ({
  contentId,
  title,
  description,
  link,
  level,
  username,
  refreshKey,
  onRated,
}) => {
  const [videoUrl, setVideoUrl] = useState(null);
  const [nptelData, setNptelData] = useState(null);

  // 🔹 Fetch only metadata on load
  const fetchNptelData = async () => {
    try {
      const res = await axios.get(
        `${BASE_URL}/api/faculty/nptel/${link}`
      );

      const data = res.data.result[0];
      setNptelData(data);
    } catch (e) {
      console.error(e);
      alert("error while fetching nptel data");
    }
  };

  useEffect(() => {
    if (link) fetchNptelData();
  }, [link]);

  // 🔹 Open video ONLY on click
  const handleClick = (e) => {
    e.preventDefault();

    if (!nptelData) return;

    const url = `http://192.168.10.202:4000/api/video?path=%2Fhome%2Fvignan%2FVideos%2F${encodeURIComponent(
      nptelData.subjectName
    )}%2F${encodeURIComponent(nptelData.title)}`;

    setVideoUrl(url);
  };

  return (
    <div className="w-full cursor-pointer border border-gray-300 rounded-lg px-4 py-2 hover:shadow-md transition">
      <a className="no-underline" onClick={handleClick}>
        <div className="flex flex-col items-start justify-between">
          <div className="w-full flex justify-between mb-3">
            <img src="/image/image.png" alt="nptel" className="w-32" />
            <div className="text-sm font-semibold flex gap-1 items-center">
              <div className="bg-green-600 w-1.5 h-1.5 rounded-full"></div>
              {level}
            </div>
          </div>

          <div className="font-semibold text-blue-600">{title}</div>
        </div>

        <p className="text-sm text-gray-600">{description}</p>
      </a>

      {/* 🎬 Video Player */}
      {videoUrl && (
        <VideoPlayer
          url={videoUrl}
          onClose={() => setVideoUrl(null)}
        />
      )}
      <ContentRatingBlock
        contentId={contentId}
        username={username}
        refreshKey={refreshKey}
        onRated={onRated}
      />
    </div>
  );
};

const CdotCard = ({
  contentId,
  title,
  description,
  link,
  level,
  date,
  username,
  refreshKey,
  onRated,
}) => {
  const server = link === 'server-1' ? "http://172.16.63.7:9080" : link === 'server-2' ? 'http://172.16.63.8:9080' : 'http://172.16.63.9:9080'

  return (<div onClick={() => window.open(server, "_blank")}
      className="w-full cursor-pointer border border-gray-300 rounded-lg px-4 pt-4 pb-2 hover:shadow-md transition">
      <div className="flex flex-col items-start justify-between">
        <div className="w-full flex justify-between items-start mb-3">
            <img src='/image/cdot_logo.png' alt="nptel" className="h-14 w-20" />
            <div className="flex flex-col items-end ">
                <div className="text-sm font-semibold flex gap-1 items-center"><div className="bg-green-600 w-1.5 h-1.5 rounded-full"></div>{date}</div>
                <div className="text-sm font-semibold flex gap-1 items-center"><div className="bg-green-600 w-1.5 h-1.5 rounded-full"></div>{level}</div>
            </div>
        </div>
        <div className="font-semibold text-blue-600">{title}</div>  
      </div>
      <p className="text-sm text-gray-600">{description}</p>
      <ContentRatingBlock
        contentId={contentId}
        username={username}
        refreshKey={refreshKey}
        onRated={onRated}
      />
    </div>
)};

const VFSTRCard = ({
  contentId,
  title,
  description,
  link,
  level,
  facultyName,
  username,
  refreshKey,
  onRated,
}) => {

  const [videoUrl, setVideoUrl] = useState(null);
  const [vfstrData, setVfstrData] = useState(null);

  // 🔹 Fetch only metadata on load
  const fetchVfstrData = async () => {
    try {
      const res = await axios.get(
        `${BASE_URL}/api/faculty/vfstr/${link}`
      );

      const data = res.data.result[0];
      setVfstrData(data);
    } catch (e) {
      console.error(e);
      alert("error while fetching nptel data");
    }
  };

  useEffect(() => {
    if (link) fetchVfstrData();
  }, [link]);

   // 🔹 Open video ONLY on click
  const handleClick = (e) => {
    e.preventDefault();

    if (!vfstrData) return;

    const url = `http://192.168.10.202:4000/api/video?path=%2Fhome%2Fvignan%2FVideos%2FVFSTR%2F${encodeURIComponent(  vfstrData.subjectName)}%2F${encodeURIComponent(vfstrData.title)}`;

    setVideoUrl(url);
  };

  return (<div className="w-full cursor-pointer border border-gray-300 rounded-lg px-4 pb-2 pt-4 hover:shadow-md transition">
      <a onClick={handleClick} className="flex flex-col items-start justify-between no-underline">
        <div className="w-full flex justify-between items-start mb-3">
            <img src='/image/logo.svg' alt="nptel" className="w-32" />
            <div className="flex flex-col items-end ">
                <div className="text-sm font-semibold flex gap-1 items-center"><div className="bg-green-600 w-1.5 h-1.5 rounded-full"></div>{facultyName}</div>
                <div className="text-sm font-semibold flex gap-1 items-center"><div className="bg-green-600 w-1.5 h-1.5 rounded-full"></div>{level}</div>
            </div>
        </div>
        <div className="font-semibold text-blue-600">{title}</div>  
        <p className="text-sm text-gray-600">{description}</p>
      </a>

      {/* 🎬 Video Player */}
      {videoUrl && (
        <VideoPlayer
          url={videoUrl}
          onClose={() => setVideoUrl(null)}
        />
      )}
      <ContentRatingBlock
        contentId={contentId}
        username={username}
        refreshKey={refreshKey}
        onRated={onRated}
      />
    </div>
)};