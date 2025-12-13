import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import ErrorPage from '../../../OtherComponent/Error'
import Loader from '../../../OtherComponent/Loader'
import Content from './Content'
import Sidebar from './Sidebar'

export default function ExploreMaterial(){

    const { id } = useParams() 
    const [subjectName, setSubjectName] = useState('')
    const [subjectCode, setSubjectCode] = useState('')
    const [loader, setLoader] = useState(true)
    const [error, setError] = useState(false)

    const fetchSubjectName = async()=>{
        setLoader(true)
        setError(false)
        try{
            const res = await axios.get(`http://localhost:5000/api/student/subjectName/${id}`)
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
            <div className="fixed h-10 left-64 right-0 flex justify-between items-center bg-gray-200 px-6">
                <div className="text-xl font-bold">{subjectName} ({subjectCode})</div>
                <Link 
                    to="/studentindex" 
                    className="group inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-2 py-1.5 text-sm font-semibold text-indigo-700 transition-all duration-200 hover:bg-indigo-100 hover:text-indigo-800 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1">
                    <svg className="w-4 h-4 transition-transform duration-200 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span>Student Dashboard</span>
                    <svg className="w-4 h-4 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                </Link>
            </div>
            <div className='w-full flex'>
                <div className="fixed w-64 top-14 bottom-0 left-0 z-40 bg-gray-200 overflow-y-scroll overflow-x-hidden thin-scrollbar">
                    <Sidebar />
                </div>
                <div className='ml-64 mt-10'>
                    <Content />
                </div>
            </div>
        </div>
    </div>
)};