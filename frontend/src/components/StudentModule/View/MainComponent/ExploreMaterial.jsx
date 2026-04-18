import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import ErrorPage from '../../../OtherComponent/Error'
import Loader from '../../../OtherComponent/Loader'
import Content from './Content'
import Sidebar from './Sidebar'
const BASE_URL = process.env.REACT_APP_BASE_URL;


export default function ExploreMaterial({ username }){

    const { id } = useParams() 
    const [subjectName, setSubjectName] = useState('')
    const [subjectCode, setSubjectCode] = useState('')
    const [topicName, setTopicName] = useState('')
    const [subtopicId, setSubtopicId] = useState(null)
    const [loader, setLoader] = useState(true)
    const [error, setError] = useState(false)

    const fetchSubjectName = async()=>{
        setLoader(true)
        setError(false)
        try{
            const res = await axios.get(`${BASE_URL}/api/student/subjectName/${id}`)
            setSubjectName(res.data.result[0].subjectName)
            setSubjectCode(res.data.result[0].subjectCode)
        }
        catch(e){
            setError(true)
        }
        finally{
            setLoader(false)
        }
    }

    const handleSubtopicSelect = (subtopicId) => {
        setSubtopicId(subtopicId);
    };

    useEffect(()=>{
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
        fetchSubjectName()
    }, [])

    if(loader){
        return(<Loader />)
    }

    if(error){
        return(<ErrorPage />)
    }

    return (<div className='min-h-screen w-full'>
        <div className='w-full flex justify-center items-start'> 
            <div className="fixed z-50 h-10 left-64 right-0 flex justify-between items-center bg-white/95 backdrop-blur-sm px-6 border-b border-gray-200 shadow-sm">
                <div className="flex items-center gap-2">
                    <div className="p-1 bg-gradient-to-br from-indigo-500 to-purple-600 rounded shadow-sm">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                    </div>
                    <div className="flex items-baseline gap-1">
                        <span className="text-lg font-bold text-gray-800">{subjectName}</span>
                        <span className="text-sm text-gray-500 font-medium">({subjectCode})</span>
                    </div>
                </div>
                <Link
                    to="/studentindex"
                    className="group flex items-center gap-2 px-2.5 py-1.5 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white text-sm font-medium rounded shadow-sm hover:shadow hover:from-indigo-700 hover:to-indigo-800 transition-all duration-200 transform hover:-translate-x-0.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:ring-offset-1 no-underline">
                    <svg className="w-4 h-4 transition-transform duration-200 group-hover:rotate-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span>Student Dashboard</span>
                </Link>
            </div>
            <div className='w-full flex'>
                <div className='fixed top-14 left-0 w-64 bg-gray-100 border-r border-gray-300'>
                    <div className="w-full flex justify-center items-center gap-2 text-gray-500 text-lg font-bold h-10 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
                        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <div>Course Outline</div>
                    </div>
                </div>
                <div className="fixed w-64 top-24 bottom-0 left-0 z-40 overflow-y-scroll overflow-x-hidden thin-scrollbar bg-white/95 backdrop-blur-sm border-r border-gray-200 shadow-sm">
                    <Sidebar handleSubtopicSelect={handleSubtopicSelect} setTopicName={setTopicName}/>
                </div>
                <div className='w-full ml-64 mt-10'>
                    <Content subtopicId={subtopicId} subjectName={subjectName} topicName={topicName} username={username} classroomId={id}/>
                </div>
            </div>
        </div>
    </div>
)};