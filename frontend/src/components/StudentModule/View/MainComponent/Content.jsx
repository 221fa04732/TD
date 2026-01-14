import { useEffect, useState } from "react"
import ErrorPage from '../../../OtherComponent/Error'
import Loader from '../../../OtherComponent/Loader'
import axios from "axios"
import { FaYoutube, FaLink, FaRobot  } from "react-icons/fa";
const BASE_URL = process.env.REACT_APP_BASE_URL;


export default function Content({subtopicId}){

    const [loader, setLoader] = useState(true)
    const [error, setError] = useState(false)
    const [content, setContent] = useState([])
    const [basicContent, setBasicContent] = useState([])
    const [intermediateContent, setIntermediateContent] = useState([]);
    const [advanceContent, setAdvanceContent] = useState([]);
    const [nptelContent, setNptelContent] = useState([]);
    const [vfstrContent, setVfstrContent] = useState([]);
    const [cdotContent, setCdotContent] = useState([]);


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
        <DisplayEcontent basicContent={basicContent} intermediateContent={intermediateContent} advanceContent={advanceContent} />
        <DisplayNPTELandVFSTRandCdot nptelContent={nptelContent} vfstrContent={vfstrContent} cdotContent={cdotContent} />   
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

const DisplayNPTELandVFSTRandCdot = ({nptelContent, vfstrContent, cdotContent}) => {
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
                    <NptelCard key={content.id} title={content.title} description={content.description} link={content.link} level={content.level} />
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
                    <VFSTRCard title={content.title} description={content.description} link={content.link} level={content.level} facultyName={content.facultyName} />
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
                    <CdotCard title={content.title} description={content.description} link={content.link} level={content.level} date={content.facultyName} />
                ))}
            </div>)}
          </div>
        </div>
      </div>
    </div>
  </div>
)}

const DisplayEcontent = ({basicContent, intermediateContent, advanceContent}) => {
  return (<div>
    <div className="bg-gradient-to-r from-slate-50 to-slate-100  border border-slate-300 shadow-sm overflow-hidden">
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white font-semibold py-3 px-6 flex items-center gap-3 border-b border-slate-700">
        <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
        E-Content from Internet
      </div>
      <div className="grid grid-cols-3 divide-x divide-slate-300">
        <div className="p-0">
          <div className="bg-gradient-to-r from-slate-400 to-slate-700 text-white font-semibold py-3 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
              </svg>
              <span>Basic Level</span>
            </div>
          </div>
          <div className="px-3 py-8 flex flex-col justify-between gap-6">
            {basicContent.length === 0 ? (<div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-28 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Content</div>
            </div>) : (<div className="w-full flex flex-col justify-start items-start gap-4">
                {basicContent.map((content)=>(
                    <EcontentCard key={content.id} title={content.title} link={content.link} description={content.description} />
                ))}
            </div>)}
            {basicContent.length ? (<button className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:opacity-90 transition shadow-md">
                <FaRobot className="text-lg" />
                <span>AI Generated Content</span>
            </button>) : null}
          </div>
        </div>
        <div className="p-0">
          <div className="bg-gradient-to-r from-slate-400 to-slate-700 text-white font-semibold py-3 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
              </svg>
              <span>Intermediate Level</span>
            </div>
          </div>
          <div className="px-3 py-8 flex flex-col justify-between gap-6">
            {intermediateContent.length === 0 ? (<div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-28 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Content</div>
            </div>) : (<div className="w-full flex flex-col justify-start items-start gap-4">
                {intermediateContent.map((content)=>(
                    <EcontentCard key={content.id} title={content.title} link={content.link} description={content.description} />
                ))}
            </div>)}
            {intermediateContent.length ? (<button className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:opacity-90 transition shadow-md">
                <FaRobot className="text-lg" />
                <span>AI Generated Content</span>
            </button>) : null}
          </div> 
        </div>
        <div className="p-0">
          <div className="bg-gradient-to-r from-slate-400 to-slate-700 text-white font-semibold py-3 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
              </svg>
              <span>Advance Level</span>
            </div>
          </div>
          <div className="px-3 py-8 flex flex-col justify-between gap-6">
            {advanceContent.length === 0 ? (<div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-28 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Content</div>
            </div>) : (<div className="w-full flex flex-col justify-start items-start gap-4">
                {advanceContent.map((content)=>(
                    <EcontentCard key={content.id} title={content.title} link={content.link} description={content.description} />
                ))}
            </div>)}
            {advanceContent.length ? (<button className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:opacity-90 transition shadow-md">
                <FaRobot className="text-lg" />
                <span>AI Generated Content</span>
            </button>) : null}
          </div>
        </div>
      </div>
    </div>
  </div>
)}

const EcontentCard = ({ title, link, description }) => {

  const isYoutube = link.includes("youtube.com") || link.includes("youtu.be");

  return (<div className="w-full border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
        <a href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 font-semibold no-underline">
            {isYoutube ? (<FaYoutube className="text-red-600 text-xl" />) : (
                <FaLink className="text-gray-600 text-lg" />)}
            <span>{title}</span>
        </a>
        <p className="text-sm text-gray-600 mt-2 ml-2">{description}</p>
    </div>
)};

const NptelCard = ({ title, description, link, level }) => {
  const nptelUrl = `https://nptel.ac.in/courses/${link}`;

  return (<div onClick={() => window.open(nptelUrl, "_blank")}
      className="w-full cursor-pointer border border-gray-300 rounded-lg px-4 py-2 hover:shadow-md transition">
      <div className="flex flex-col items-start justify-between">
        <div className="w-full flex justify-between mb-3">
            <img src='/image/image.png' alt="nptel" className="w-32" />
            <div className="text-sm font-semibold flex gap-1 items-center"><div className="bg-green-600 w-1.5 h-1.5 rounded-full"></div>{level}</div>
        </div>
        <div className="font-semibold text-blue-600">{title}</div>
      </div>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
)};

const CdotCard = ({ title, description, link, level, date }) => {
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
    </div>
)};

const VFSTRCard = ({ title, description, link, level, facultyName }) => {
  return (<div onClick={() => window.open(link, "_blank")}
      className="w-full cursor-pointer border border-gray-300 rounded-lg px-4 pb-2 pt-4 hover:shadow-md transition">
      <div className="flex flex-col items-start justify-between">
        <div className="w-full flex justify-between items-start mb-3">
            <img src='/image/logo.svg' alt="nptel" className="w-32" />
            <div className="flex flex-col items-end ">
                <div className="text-sm font-semibold flex gap-1 items-center"><div className="bg-green-600 w-1.5 h-1.5 rounded-full"></div>{facultyName}</div>
                <div className="text-sm font-semibold flex gap-1 items-center"><div className="bg-green-600 w-1.5 h-1.5 rounded-full"></div>{level}</div>
            </div>
        </div>
        <div className="font-semibold text-blue-600">{title}</div>  
      </div>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
)};
