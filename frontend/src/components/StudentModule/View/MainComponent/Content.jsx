import { useEffect, useState } from "react"
import ErrorPage from '../../../OtherComponent/Error'
import Loader from '../../../OtherComponent/Loader'
import axios from "axios"

export default function Content({subtopicId}){

    const [loader, setLoader] = useState(true)
    const [error, setError] = useState(false)
    const [content, setContent] = useState([])

    const fetchContent = async()=>{
        setLoader(true)
        setError(false)
        try{
            const res = await axios.get('http://localhost:5000/haha')
            setContent(res.data)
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

    return(<div>
        {subtopicId}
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
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 ">
          <p className="text-blue-800 font-medium mb-2">How to get started:</p>
          <ul className="text-blue-700 text-left list-disc list-inside space-y-1">
            <li>Browse the chapter → topics → subtopic in the sidebar</li>
            <li>Click on any subtopic to load its content</li>
            <li>Start exploring and learning!</li>
          </ul>
        </div>
      </div>
    </div>
  );
};