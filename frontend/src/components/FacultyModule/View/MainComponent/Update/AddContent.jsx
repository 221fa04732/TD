import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Loader from '../../../../OtherComponent/Loader'
import ErrorPage from "../../../../OtherComponent/Error";
import Footer from '../../../../OtherComponent/Footer'
import { FaYoutube, FaLink  } from "react-icons/fa";
import VideoPlayer from "../../../../OtherComponent/VideoPlayer";
import YouTubeVideoIndex from "../../../../StudentModule/View/MainComponent/ExploreMaterial/Function/YouTubeVideoIndex";
const BASE_URL = process.env.REACT_APP_BASE_URL;


export default function AddContent(){

  const {classroomId, subtopicId, subjectCode } = useParams()
  const [loader, setLoader] = useState(true)
  const [error, setError] = useState(false)
  const [content, setContent] = useState([])
  const [subtopicName, setSubtopicName] = useState(null)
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
  
  const fetchSubtopicName = async()=>{
    setLoader(true)
    setError(false)
    try{
      const res = await axios.get(`${BASE_URL}/api/faculty/subtopicName/${subtopicId}`)
      setSubtopicName(res.data.result[0].subtopicName)
      fetchContent()
    }
    catch(e){
      setError(true)
      setLoader(false)
    }
  }

  const fetchContent = async()=>{
    try{
      const res = await axios.get(`${BASE_URL}/api/faculty/content/${subtopicId}`)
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
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
    fetchSubtopicName()
  }, [])

  useEffect(()=>{
    organizedContent(content)
  }, [content])

  if(loader){
    return(<Loader />)
  }

  if(error){
    return(<ErrorPage />)
  }

  return(<div className="w-full flex flex-col min-h-screen justify-center items-start">
    <Header subtopicName={subtopicName} classroomId={classroomId} />
    <div className="w-full my-12 min-h-screen flex flex-col justify-start items-center gap-12">
      <UpdateEcontent subtopicId={subtopicId} basicContent={basicContent} intermediateContent={intermediateContent} advanceContent={advanceContent} fetchContent={fetchContent}/>
      <UpdateNPTELandVFSTR subtopicId={subtopicId} nptelContent={nptelContent} vfstrContent={vfstrContent} subjectCode={subjectCode}fetchContent={fetchContent} />
      <UpdateCdotandQuize subtopicId={subtopicId} cdotContent={cdotContent} fetchContent={fetchContent}/>
    </div>
    <div className="w-full"><Footer /></div>
  </div>
)}


const Header = ({subtopicName, classroomId})=>{
  return(<div className="fixed left-0 right-0 top-14 h-10 bg-white/95 backdrop-blur-lg px-6 border-b border-gray-200 shadow-sm z-50">
    <div className="flex justify-between items-center h-full max-w-7xl mx-auto">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <div className="absolute inset-0 w-2 h-2 bg-green-400 rounded-full animate-ping opacity-75"></div>
          </div>
          <div className="text-md font-semibold text-gray-900 truncate max-w-xs">{subtopicName}</div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Link to={`/facultyindex/update/${classroomId}`}
          className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 px-3 py-1.5 rounded-md bg-indigo-50 hover:bg-indigo-100 transition-colors duration-150 group no-underline">
          <svg className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          BACK TO CHAPTER
        </Link>
        <Link to={'/facultyindex'}
          className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 px-3 py-1.5 rounded-md bg-indigo-50 hover:bg-indigo-100 transition-colors duration-150 group no-underline">
          <svg className="w-3.5 h-3.5 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
          FACULTY DASHBOARD
        </Link>
      </div>
    </div>
  </div>
)}

const UpdateCdotandQuize = ({subtopicId, cdotContent, fetchContent}) => {

  const [openModal, setOpenModal] = useState(false);
  const [contentType, setContentType] = useState(null);

  return (<div className="w-11/12 mt-8">
    <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-300 shadow-sm overflow-hidden">
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white font-semibold py-3 px-6 flex items-center gap-3 border-b border-gray-700">
        <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
        E-Content Schedule by Faculty
      </div>
      <div className="grid grid-cols-2 divide-x divide-gray-300">
        <div className="p-0">
          <div className="bg-gradient-to-r from-slate-400 to-slate-700 text-white font-semibold py-3 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
              </svg>
              <span>C-Dot</span>
            </div>
          </div>
          <div className="px-3 py-8">
            <button onClick={(()=>{
              setOpenModal(true)
              setContentType('cdot')
            })} className="w-full text-white font-medium py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 mb-4 bg-blue-400 hover:bg-blue-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Add Content
            </button>
            <div className="flex flex-col justify-between gap-6">
              {cdotContent.length === 0 ? (<div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-28 flex items-center justify-center">
                <div className="text-gray-500 font-bold">No Content</div>
              </div>) : (<div className="w-full flex flex-col justify-start items-start gap-4">
                  {cdotContent.map((content)=>(
                      <CdotCard title={content.title} description={content.description} link={content.link} level={content.level} date={content.facultyName} />
                  ))}
              </div>)}
            </div>
          </div>
        </div><div className="p-0">
          <div className="bg-gradient-to-r from-slate-400 to-slate-700 text-white font-semibold py-3 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
              </svg>
              <span>Test</span>
            </div>
          </div>
          <div className="px-3 py-8">
            <button className="w-full text-white font-medium py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 mb-4 bg-blue-400 hover:bg-blue-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Add Test
            </button>
            <div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-24 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Test Added Yet!</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <AddContentForm open={openModal} onClose={() => setOpenModal(false)} subtopicId={subtopicId} contentType={contentType} fetchContent={fetchContent}/>
  </div>
)}

const UpdateNPTELandVFSTR = ({subtopicId, nptelContent, vfstrContent, subjectCode, fetchContent}) => {

  const [openModal, setOpenModal] = useState(false);
  const [contentType, setContentType] = useState(null);

  return (<div className="w-11/12 mt-8">
    <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-300 shadow-sm overflow-hidden">
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white font-semibold py-3 px-6 flex items-center gap-3 border-b border-gray-700">
        <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
        E-Content from Local Server
      </div>
      <div className="grid grid-cols-2 divide-x divide-gray-300">
        <div className="p-0">
          <div className="bg-gradient-to-r from-slate-400 to-slate-700 text-white font-semibold py-3 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
              </svg>
              <span>NPTEL</span>
            </div>
          </div>
          <div className="px-3 py-8">
            <button onClick={(()=>{
              setOpenModal(true)
              setContentType('nptel')
            })} className="w-full text-white font-medium py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 mb-4 bg-blue-400 hover:bg-blue-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Add Content
            </button>
            <div className="flex flex-col justify-between gap-6">
              {nptelContent.length === 0 ? (<div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-28 flex items-center justify-center">
                <div className="text-gray-500 font-bold">No Content</div>
              </div>) : (<div className="w-full flex flex-col justify-start items-start gap-4">
                  {nptelContent.map((content)=>(
                      <NptelCard key={content.id} title={content.title} description={content.description} link={content.link} level={content.level} />
                  ))}
              </div>)}
            </div>
          </div>
        </div><div className="p-0">
          <div className="bg-gradient-to-r from-slate-400 to-slate-700 text-white font-semibold py-3 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
              </svg>
              <span>VFSTR</span>
            </div>
          </div>
          <div className="px-3 py-8">
            <button onClick={(()=>{
              setOpenModal(true)
              setContentType('vfstr')
            })} className="w-full text-white font-medium py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 mb-4 bg-blue-400 hover:bg-blue-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Add Content
            </button>
            <div className="flex flex-col justify-between gap-6">
              {vfstrContent.length === 0 ? (<div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-28 flex items-center justify-center">
                <div className="text-gray-500 font-bold">No Content</div>
              </div>) : (<div className="w-full flex flex-col justify-start items-start gap-4">
                  {vfstrContent.map((content)=>(
                      <VFSTRCard title={content.title} description={content.description} link={content.link} level={content.level} facultyName={content.facultyName} />
                  ))}
              </div>)}
            </div>
          </div>
        </div>
      </div>
    </div>
    <AddContentForm open={openModal} onClose={() => setOpenModal(false)} subtopicId={subtopicId} contentType={contentType} subjectCode={subjectCode} fetchContent={fetchContent}/>
  </div>
)}

const UpdateEcontent = ({subtopicId, basicContent, intermediateContent, advanceContent, fetchContent}) => {

  const [openModal, setOpenModal] = useState(false);
  const [contentType, setContentType] = useState(null);

  return (<div className="w-11/12 mt-8">
    <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-300 shadow-sm overflow-hidden">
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
          <div className="px-3 py-8">
            <button onClick={(()=>{
              setOpenModal(true)
              setContentType('basic')
            })} className="w-full text-white font-medium py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 mb-4 bg-blue-400 hover:bg-blue-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Add Content
            </button>
            <div className="h-full flex flex-col justify-between gap-6">
              {basicContent.length === 0 ? (<div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-28 flex items-center justify-center">
                <div className="text-gray-500 font-bold">No Content</div>
              </div>) : (<div className="w-full flex flex-col justify-start items-start gap-4">
                  {basicContent.map((content)=>(
                      <EcontentCard key={content.id} title={content.title} link={content.link} description={content.description} />
                  ))}
              </div>)}
            </div>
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
          <div className="px-3 py-8">
            <button onClick={(()=>{
              setOpenModal(true)
              setContentType('intermediate')
            })} className="w-full text-white font-medium py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 mb-4 bg-blue-400 hover:bg-blue-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Add Content
            </button>
             <div className="h-full flex flex-col justify-between gap-6">
              {intermediateContent.length === 0 ? (<div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-28 flex items-center justify-center">
                <div className="text-gray-500 font-bold">No Content</div>
              </div>) : (<div className="w-full flex flex-col justify-start items-start gap-4">
                  {intermediateContent.map((content)=>(
                      <EcontentCard key={content.id} title={content.title} link={content.link} description={content.description} />
                  ))}
              </div>)}
            </div> 
          </div>
        </div><div className="p-0">
          <div className="bg-gradient-to-r from-slate-400 to-slate-700 text-white font-semibold py-3 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
              </svg>
              <span>Advance Level</span>
            </div>
          </div>
          <div className="px-3 py-8">
            <button onClick={(()=>{
              setOpenModal(true)
              setContentType('advance')
            })} className="w-full text-white font-medium py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 mb-4 bg-blue-400 hover:bg-blue-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Add Content
            </button>
            <div className="h-full flex flex-col justify-between gap-6">
              {advanceContent.length === 0 ? (<div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-28 flex items-center justify-center">
                <div className="text-gray-500 font-bold">No Content</div>
              </div>) : (<div className="w-full flex flex-col justify-start items-start gap-4">
                  {advanceContent.map((content)=>(
                      <EcontentCard key={content.id} title={content.title} link={content.link} description={content.description} />
                  ))}
              </div>)}
            </div>
          </div>
        </div>
      </div>
    </div>
    <AddContentForm open={openModal} onClose={() => setOpenModal(false)} subtopicId={subtopicId} contentType={contentType} fetchContent={fetchContent}/>
  </div>
)}

const AddContentForm = ({ open, onClose, subtopicId, contentType, subjectCode , fetchContent}) => {

  const [level, setLevel] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [link, setLink] = useState('');
  const [facultyName, setFacultyName] = useState(null);
  const [nptelvideos, setNptelvideos] = useState([])
  const [vfstrvideos, setVfstrvideos] = useState([])
  const [nptelId, setnptelId] = useState(null)
  const [vfstrId, setvfstrId] = useState(null)
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [cdotServer, setCdotServer] = useState('')

  const handleClose = ()=>{
    setLevel('')
    setTitle('')
    setDescription('')
    setLink('')
    setFacultyName(null)
    setNptelvideos([])
    setnptelId(null)
    setDate("")
    setTime('')
    setCdotServer('')
    setVfstrvideos([])
    setvfstrId('')
    onClose()
  }

  const formatDateTime = (date, time) => {
    const [y, m, d] = date.split("-");
    return `${d}-${m}-${y}, ${time}`;
  };

  const fetchNPTELVideos = async() =>{
    try{
      const res = await axios.get(`${BASE_URL}/api/faculty/nptel-videos/${subjectCode}`)
      setNptelvideos(res.data.result)
    }
    catch{
      console.log('error while fetching nptel videos')
    }
  };

  const fetchVFSTRVideos = async() =>{
    try{
      const res = await axios.get(`${BASE_URL}/api/faculty/vfstr-videos/${subjectCode}`)
      setVfstrvideos(res.data.result)
    }
    catch{
      console.log('error while fetching vfstr videos')
    }
  };

  const handleAddContent = async(e) =>{
    e.preventDefault();
    try{
      await axios.post(`${BASE_URL}/api/faculty/addContent`,{
        subtopicId : subtopicId, 
        level : contentType === 'basic' ? 'basic' : contentType === 'intermediate' ? 'intermediate' : contentType === 'advance' ? 'advance' : level, 
        title : title, 
        description: description, 
        link : contentType === 'nptel' ? nptelId : contentType === 'cdot' ? cdotServer : contentType === 'vfstr' ? vfstrId : link, 
        contentType : contentType, 
        facultyName : contentType === 'cdot' ? formatDateTime(date, time) : facultyName
      })
      fetchContent()
      handleClose()
      alert('content added sucessfully')
    }
    catch{
      alert('error occured')
    }
  };

  useEffect(()=>{
    if(contentType === 'nptel'){
      fetchNPTELVideos()
    }
  }, [contentType === 'nptel' && open])

  useEffect(()=>{
    if(contentType === 'vfstr'){
      fetchVFSTRVideos()
    }
  }, [contentType === 'vfstr' && open])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  if(!open){
    return null;
  }

  return (<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    <div onClick={onClose} className="absolute inset-0 bg-black/60"/>
    <div className="relative z-10 w-full max-w-4xl bg-white rounded-xl shadow-xl overflow-hidden">
      <form onSubmit={handleAddContent} className="p-6 max-h-[70vh] overflow-y-auto">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter content title"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              required/>
          </div>
          { contentType === 'nptel' && <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
              NPTEL Videos <span className="text-red-500">*</span>
            </label>
            <select
              value={nptelId}
              onChange={(e) => setnptelId(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
              required>
              <option>Select NPTEL Video</option>
              {nptelvideos.map((video)=>(
                <option key={video.id} value={video.id}>{video.title}</option>
              ))}
            </select>
          </div>}
          { contentType === 'vfstr' && <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
              VFSTR Videos <span className="text-red-500">*</span>
            </label>
            <select
              value={vfstrId}
              onChange={(e) => setvfstrId(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
              required>
              <option>Select VFSTR Video</option>
              {vfstrvideos.map((video)=>(
                <option key={video.id} value={video.id}>{video.title}</option>
              ))}
            </select>
          </div>}
          { contentType === 'cdot' && <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
              C-Dot Server <span className="text-red-500">*</span>
            </label>
            <select
              value={cdotServer}
              onChange={(e) => setCdotServer(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
              required>
              <option value="" disabled>Select Server</option>
              <option value="server-1">C-Dot Server 01</option>
              <option value="server-2">C-Dot Server 02</option>
              <option value="server-3">C-Dot Server 03</option>
            </select>
          </div>}
          {contentType !== 'nptel' && contentType !== 'cdot' && contentType !== 'vfstr' && <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
              Content URL <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://example.com/content"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              required/>
          </div>}
          { contentType !== 'basic' && contentType !== 'intermediate' && contentType !== 'advance' && <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
              Level <span className="text-red-500">*</span>
            </label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
              required>
              <option value="" disabled>Select level</option>
              <option value="basic">Basic</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>}
          { contentType === 'vfstr' && <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
              Faculty Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={facultyName}
              onChange={(e) => setFacultyName(e.target.value)}
              placeholder="Optional: Enter faculty name"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"/>
          </div>}
          {contentType === 'cdot' && <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
              Date and Time<span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required/>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required/>
            </div>
          </div>}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter content description"
              rows="3"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
              required/>
          </div>
        </div>
        <div className="flex gap-2 pt-2">
          <button onClick={(()=>{
            handleClose()
          })}className="bg-red-500 text-white font-medium py-2 px-4 rounded-md hover:bg-red-600">
            Cancel
          </button>
          <button type="submit" className="bg-blue-500 text-white font-medium py-2 px-4 rounded-md hover:bg-blue-600">
            Add Content
          </button>
        </div>
      </form>
    </div>
  </div>
)};

const EcontentCard = ({ title, link, description }) => {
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
    </div>
  );
};

const NptelCard = ({ title, description, link, level }) => {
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
    </div>
  );
};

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
    </div>
)};