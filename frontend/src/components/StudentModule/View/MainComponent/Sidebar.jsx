import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios from 'axios'
const BASE_URL = process.env.REACT_APP_BASE_URL;


export default function Sidebar({handleSubtopicSelect, setTopicName}){

    const { id } = useParams()
    const [chapter, setChapter] = useState([])
    const [openChapterId, setOpenChapterId] = useState([])
   
    const fetchAllChapter = async()=>{
        try{
            const res= await axios.get(`${BASE_URL}/api/student/chapter/${id}`)
            setChapter(res.data.result)
        }
        catch(e){
            alert('error occured')
        }
    }

    const handleOpenChapter = (id)=>{
        const isAlreadyExist = openChapterId.includes(id);
        if(!isAlreadyExist){
            setOpenChapterId(prev => [...prev, id])
        }
        else{
            setOpenChapterId(prev => prev.filter(item => item !== id))
        }
    }

    useEffect(()=>{
        fetchAllChapter()
    }, [])

    if(chapter.length===0){
        return(<NoContentSidebar />)
    }
    
    return(<div className="py-3 px-1"> 
        <div className="space-y-1.5">
            {chapter.map((chapter)=>(
                <div key={chapter.id} className="group">
                    <div className={`flex items-center justify-between px-2 py-3 rounded-lg cursor-pointer transition-all duration-200 ${openChapterId.includes(chapter.id) ? 'bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 shadow-sm' : 'hover:bg-gray-50 border border-transparent hover:border-gray-100'}`}
                        onClick={() => handleOpenChapter(chapter.id)}>
                        <div className="flex items-center gap-2 min-w-0">
                            <div className={`p-1 rounded-md flex-shrink-0 ${openChapterId.includes(chapter.id) ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'}`}>
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    {openChapterId.includes(chapter.id) ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />}
                                </svg>
                            </div>
                            <span className={`text-sm font-medium  ${openChapterId.includes(chapter.id) ? 'text-indigo-700' : 'text-gray-700'}`}>{chapter.chapterName}
                            </span>
                        </div>
                        <svg 
                            className={`w-3.5 h-3.5 flex-shrink-0 transition-transform duration-200 ${openChapterId.includes(chapter.id) ? 'text-indigo-500 rotate-90' : 'text-gray-400'}`}
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </div>
                    {openChapterId.includes(chapter.id) && (
                        <div className="ml-1.5 pl-1 mt-1.5 border-l border-gray-200">
                            <TopicList chapterId={chapter.id} handleSubtopicSelect={handleSubtopicSelect} setTopicName={setTopicName}/>
                        </div>
                    )}
                </div>
            ))}
        </div>
    </div>
)}

const TopicList = ({chapterId, handleSubtopicSelect, setTopicName}) => {

    const [topic, setTopic] = useState([])
    const [openTopicId, setOpenTopicId] = useState([])

    const fetchAllTopic = async()=>{
        try{
            const res= await axios.get(`${BASE_URL}/api/student/topic/${chapterId}`)
            setTopic(res.data.result)
        }
        catch(e){
            alert('error occured')
        }
    }

    const handleOpenTopic = (id)=>{
        const isAlreadyExist = openTopicId.includes(id);
        if(!isAlreadyExist){
            setOpenTopicId(prev => [...prev, id])
        }
        else{
            setOpenTopicId(prev => prev.filter(item => item !== id))
        }
    }

    useEffect(()=>{
        fetchAllTopic()
    }, [])

    return(<div className="space-y-1.5">
        {topic.map((topic)=>(
            <div key={topic.id} className="group">
                <div className={`flex items-center justify-between px-1.5 py-2 rounded-lg cursor-pointer transition-all duration-200 ${openTopicId.includes(topic.id) ? 'bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100' : 'hover:bg-gray-50'}`}
                    onClick={() => handleOpenTopic(topic.id)}>
                    <div className="flex items-center gap-2 min-w-0">
                        <div className={`p-1 rounded flex-shrink-0 ${ openTopicId.includes(topic.id) ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'}`}>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                        </div>
                        <span className={`text-xs truncate ${openTopicId.includes(topic.id) ? 'text-blue-700 font-medium' : 'text-gray-600'}`}>{topic.topicName}
                        </span>
                    </div>
                    <svg className={`w-3.5 h-3.5 flex-shrink-0 transition-transform duration-200 ${openTopicId.includes(topic.id) ? 'text-blue-500 rotate-90' : 'text-gray-400'}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                </div> 
                {openTopicId.includes(topic.id) && (
                    <div className="ml-1  pl-0.5 mt-1 border-l border-gray-200">
                        <SubTopicList topicId={topic.id} handleSubtopicSelect={handleSubtopicSelect} setTopicName={setTopicName}/>
                    </div>
                )}
            </div>
        ))}    
    </div>
)}

const SubTopicList = ({topicId, handleSubtopicSelect, setTopicName}) => {

    const [subtopic, setSubtopic] = useState([])

    const fetchAllSubtopic = async()=>{
        try{
            const res= await axios.get(`${BASE_URL}/api/student/subtopic/${topicId}`)
            setSubtopic(res.data.result)
        }
        catch(e){
            alert('error occured')
        }
    }

    useEffect(()=>{
        fetchAllSubtopic()
    }, [])

    return(<div className="space-y-1">
        {subtopic.map((subtopic)=>(
            <div key={subtopic.id}
                onClick={() => {
                    handleSubtopicSelect(subtopic.id) 
                    setTopicName(subtopic.subtopicName)
                }}
                className="group flex items-center gap-2 px-1 py-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-green-50 hover:border hover:border-emerald-100 active:scale-[0.98]">
                <div className="p-1 bg-gray-100 group-hover:bg-emerald-100 rounded text-gray-500 group-hover:text-emerald-600 transition-colors duration-200 flex-shrink-0">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                </div>
                <span className="text-xs text-gray-600 group-hover:text-emerald-700 font-medium flex-1 truncate">
                    {subtopic.subtopicName}
                </span>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0">
                    <svg className="w-3 h-3 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                </div>
            </div>
        ))}
        {subtopic.length === 0 && (
            <div className="px-2.5 py-2 text-center">
                <p className="text-xs text-gray-400 italic">No subtopics</p>
            </div>
        )}
    </div>
)}

const NoContentSidebar = () => {
  return (
    <div className="w-64 h-full bg-gradient-to-b from-gray-50 to-white border-r border-gray-200">
      <div className="p-4 flex flex-col items-center justify-center h-[calc(100vh-12rem)] text-center">
        <div className="w-16 h-16 mb-4 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl shadow-inner">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        
        <h3 className="text-sm font-bold text-gray-700 mb-2">No Content Available</h3>
        
        <p className="text-xs text-gray-500 mb-6 leading-relaxed">
          Course materials haven't been added yet. Please check back later or contact your instructor.
        </p>
      </div>
    </div>
  );
};

