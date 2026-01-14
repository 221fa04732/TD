import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Loader from '../../../../OtherComponent/Loader'
import ErrorPage from "../../../../OtherComponent/Error";
import Footer from '../../../../OtherComponent/Footer'
const BASE_URL = process.env.REACT_APP_BASE_URL;


export default function AddContent(){

  const { classroomId, subtopicId } = useParams()
  const [loader, setLoader] = useState(true)
  const [error, setError] = useState(false)
  const [content, setContent] = useState([])
  const [subtopicName, setSubtopicName] = useState(null)
  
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

  if(loader){
    return(<Loader />)
  }

  if(error){
    return(<ErrorPage />)
  }

  return(<div className="w-full flex flex-col min-h-screen justify-center items-start">
    <Header subtopicName={subtopicName} classroomId={classroomId} />
    <div className="w-full my-12 min-h-screen flex flex-col justify-start items-center gap-12">
      <UpdateEcontent subtopicId={subtopicId} />
      <UpdateNPTELandVFSTR subtopicId={subtopicId} />
      <UpdateCdotandQuize subtopicId={subtopicId} />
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
        <Link to={''}
          className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 px-3 py-1.5 rounded-md bg-indigo-50 hover:bg-indigo-100 transition-colors duration-150 group no-underline">
          <svg className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          PREVIEW
        </Link>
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

const UpdateCdotandQuize = ({subtopicId}) => {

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
            <div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-24 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Content</div>
            </div>
          </div>
        </div><div className="p-0">
          <div className="bg-gradient-to-r from-slate-400 to-slate-700 text-white font-semibold py-3 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
              </svg>
              <span>Quize</span>
            </div>
          </div>
          <div className="px-3 py-8">
            <button className="w-full text-white font-medium py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 mb-4 bg-blue-400 hover:bg-blue-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Add Quize
            </button>
            <div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-24 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Quize</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <AddContentForm open={openModal} onClose={() => setOpenModal(false)} subtopicId={subtopicId} contentType={contentType}/>
  </div>
)}

const UpdateNPTELandVFSTR = ({subtopicId}) => {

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
            <div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-24 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Content</div>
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
            <div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-24 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Content</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <AddContentForm open={openModal} onClose={() => setOpenModal(false)} subtopicId={subtopicId} contentType={contentType} />
  </div>
)}

const UpdateEcontent = ({subtopicId}) => {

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
            <div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-24 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Content</div>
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
            <div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-24 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Content</div>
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
            <div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50 p-6 text-center min-h-24 flex items-center justify-center">
              <div className="text-gray-500 font-bold">No Content</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <AddContentForm open={openModal} onClose={() => setOpenModal(false)} subtopicId={subtopicId} contentType={contentType} />
  </div>
)}

const AddContentForm = ({ open, onClose, subtopicId, contentType }) => {

  const [level, setLevel] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [link, setLink] = useState('');
  const [facultyName, setFacultyName] = useState(null);
  const [nptelvideos, setNptelvideos] = useState([])
  const [nptelId, setnptelId] = useState(null)
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [cdotServer, setCdotServer] = useState('')
  const [material, setMaterial] = useState('')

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
    setMaterial('')
    onClose()
  }

  const formatDateTime = (date, time) => {
    const [y, m, d] = date.split("-");
    return `${d}-${m}-${y}, ${time}`;
  };

  const fetchNPTELVideos = async() =>{
    try{
      const res = await axios.get(`${BASE_URL}/api/faculty/nptel-videos`)
      setNptelvideos(res.data.result)
    }
    catch{
      console.log('error while fetching nptel videos')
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
        link : contentType === 'nptel' ? nptelId : contentType === 'cdot' ? cdotServer : contentType === 'vfstr' ? 'video-file path' : link, 
        contentType : contentType, 
        facultyName : contentType === 'cdot' ? formatDateTime(date, time) : facultyName
      })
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
          { contentType === 'vfstr' && <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
              Upload Video/Pdf <span className="text-red-500">*</span>
            </label>
            <input
              type="file"
              onChange={(e) => setMaterial(e.target.files[0])}
              className="block w-full text-sm text-gray-600 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100
              border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required/>
          </div>}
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
                <option value={video.id}>{video.title}</option>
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