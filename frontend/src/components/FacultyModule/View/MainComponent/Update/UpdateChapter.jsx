import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios from "axios"
import Loader from '../../../../OtherComponent/Loader'
import ErrorPage from '../../../../OtherComponent/Error'
import { Link } from "react-router-dom"
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import UpdateTopic from "./UpdateTopic"
import StandardBookUploadModal from "./StandardBookUploadModal"
const BASE_URL = process.env.REACT_APP_BASE_URL;


export default function UpdateChapter(){

    const { id } = useParams()
    const [loader, setLoader] = useState(true)
    const [error, setError] = useState(false)
    const [subjectName, setSubjectName] = useState(null)
    const [subjectCode, setSubjectCode] = useState(null)
    const [chapterName, setChapterName] = useState("") 
    const [chapters, setChapters] = useState([])
    const [openChapterId, setOpenChapterId] = useState([])
    const [updateChapterId, setUpdateChapterId]= useState(null)
    const [standardBookModalOpen, setStandardBookModalOpen] = useState(false)
    
    const fetchSubjectName = async()=>{
        setLoader(true)
        setError(false)
        try{
            const res = await axios.get(`${BASE_URL}/api/faculty/subjectName/${id}`)
            setSubjectName(res.data.result[0].subjectName)
            setSubjectCode(res.data.result[0].subjectCode)
        }
        catch(e){
            setError(true)
            setLoader(false)
        }
    }

    const fetchAllChapter = async()=>{
        try{
            const res = await axios.get(`${BASE_URL}/api/faculty/chapter/${id}`)
            setChapters(res.data.result)
        }
        catch(e){
            setError(true)
        }
        finally{
            setLoader(false)
        }
    }

    const handleAddChapter = async()=>{
        try{
            const res = await axios.post(`${BASE_URL}/api/faculty/addChapter`,{
                classroomId : id,
                chapterName: chapterName,
                sequence : chapters.length+1
            })
            alert("added sucessfully")
            setChapterName('')
        }
        catch(e){
            alert("Error occured")
        }
        finally{
            fetchAllChapter()
        }
    }

    const handleUpdateChapter = async()=>{
        try{
            const res = await axios.post(`${BASE_URL}/api/faculty/updateChapter`,{
                chapterId : updateChapterId,
                chapterName: chapterName
            })
            alert("updated sucessfully")
            setChapterName('')
            setUpdateChapterId(null)
        }
        catch(e){
            alert("Error occured")
        }
        finally{
            fetchAllChapter()
        }
    }

    const handleDeleteChapter = async(id)=>{
        try{
            const res = await axios.delete(`${BASE_URL}/api/faculty/deleteChapter/${id}`)
            alert("deleted sucessfully")
        }
        catch(e){
            alert("Error occured")
        }
        finally{
            fetchAllChapter()
        }
    }

    const handleDragEnd = async (result) => {
        const { source, destination } = result;
        // dropped outside list
        if (!destination) return;
        // no position change
        if (source.index === destination.index && source.droppableId === destination.droppableId) return;
        // Make a copy and reorder locally (optimistic update)
        const newChapters = Array.from(chapters);
        const [moved] = newChapters.splice(source.index, 1);
        newChapters.splice(destination.index, 0, moved);
        // Prepare payload (array of ids in new order)
        const chapterOrder = newChapters.map((c) => c.id);
        try {
            await axios.post(`${BASE_URL}/api/faculty/reorder-chapters`, {        
                chapterOrder, 
            });
            await fetchAllChapter();
        } 
        catch (err) {
            alert("Could not save new order. Restoring server state.");
            await fetchAllChapter();
        }
    };

    useEffect(()=>{
        window.scrollTo({
            top : 0,
            behavior : 'smooth'
        })
        fetchSubjectName();
    }, [])

    useEffect(()=>{
        if(subjectName && subjectCode){
            fetchAllChapter()
        }
    }, [subjectName, subjectCode])

    if(loader){
        return(<Loader />)
    }

    if(error){
        return(<ErrorPage />)
    }

    return(<div className="min-h-screen w-full flex flex-col justify-start items-center">
        <div className="w-11/12 flex justify-between items-center">
            <div className="text-xl font-bold">{subjectName} ({subjectCode})</div>
            <Link 
                to="/facultyindex" 
                className="group inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition-all duration-200 hover:bg-indigo-100 hover:text-indigo-800 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1">
                <svg className="w-4 h-4 transition-transform duration-200 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span>Faculty Dashboard</span>
                <svg className="w-4 h-4 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
            </Link>
        </div>
        <div className="mx-auto w-11/12 mt-6">
            <div className="bg-white rounded-2xl  border border-slate-200 overflow-hidden">
            <div className="relative w-full flex justify-center items-center bg-yellow-200/70 py-2">
                <h2 className="text-xl font-bold text-blue-600">Manage Chapter</h2>
                <button
                    type="button"
                    onClick={() => setStandardBookModalOpen(true)}
                    className="absolute right-2 inline-flex items-center justify-center rounded-lg bg-blue-200 px-4 py-2 text-xs font-semibold text-red-700 transition-all duration-200 hover:bg-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 no-underline">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    Add standard book
                </button>
            </div>
            <div className="p-4">
                <div className="bg-blue-50 rounded-xl py-2 px-6 border border-slate-200">
                <h3 className="text-sm font-semibold text-slate-800 mb-1 ml-2">New Chapter
                </h3>
                <div className="flex flex-col gap-4 sm:flex-row">
                    <div className="flex-1">
                    <input
                        type="text"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                        placeholder="Enter chapter name"
                        value={chapterName}
                        onChange={(e) => setChapterName(e.target.value)}
                    />
                    </div>
                    {updateChapterId ? (
                    <button
                        className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus:outline-none focus:ring-3 focus:ring-emerald-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={handleUpdateChapter}
                        disabled={!chapterName.trim()}>
                        Update Chapter
                    </button> ) : (
                    <button
                        className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus:outline-none focus:ring-3 focus:ring-emerald-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={handleAddChapter}
                        disabled={!chapterName.trim()}>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Chapter
                    </button> )}
                </div>
              </div>
            </div>
            <DragDropContext onDragEnd={handleDragEnd}>
                <div className="ml-6 mb-6">
                <Droppable droppableId="chapters-droppable" direction="vertical" type="CHAPTER">
                {(provided) => (
                    <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                    {chapters.length === 0 ? (
                        <div className="text-center py-12">
                        <div className="text-slate-400 mb-3"></div>
                        <p className="text-slate-500 font-medium">No chapters added yet</p>
                        <p className="text-slate-400 text-sm mt-1">Add your first chapter</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-200">
                        {chapters.map((chapter, index) => (
                            <Draggable key={chapter.id} draggableId={`chapter-${chapter.id}`} index={index}>
                            {(dragProvided, dragSnapshot) => (
                                <div
                                ref={dragProvided.innerRef}
                                {...dragProvided.draggableProps}
                                className="flex flex-col items-center justify-center py-3 transition-colors duration-150">
                                <div className="w-full flex items-center justify-between px-3">
                                  <div className="flex items-center">
                                    <div
                                      {...dragProvided.dragHandleProps}
                                      className="w-6 h-6 rounded-full bg-blue-300 mr-4 flex items-center justify-center cursor-grab"
                                      aria-hidden>
                                      <svg className="w-3 h-3 text-gray-600" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <circle cx="2" cy="2" r="1" fill="currentColor"/>
                                        <circle cx="6" cy="2" r="1" fill="currentColor"/>
                                        <circle cx="2" cy="6" r="1" fill="currentColor"/>
                                        <circle cx="6" cy="6" r="1" fill="currentColor"/>
                                      </svg>
                                    </div>

                                    <div>
                                        <span className="text-sm font-semibold text-slate-800 block">
                                        {`Chapter ${index + 1} - ${chapter.chapterName}`}
                                        </span>
                                    </div>
                                    </div>
                                    <div className="flex gap-2">
                                    <button
                                        onClick={() => {
                                            setOpenChapterId((prev) => {
                                                if (prev.includes(chapter.id)) return prev.filter((id) => id !== chapter.id);
                                                return [...prev, chapter.id];
                                            });
                                        }}
                                        className="inline-flex items-center justify-center rounded-lg border border-indigo-500 bg-white px-4 py-2 text-xs font-semibold text-indigo-600 transition-all duration-200 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:ring-opacity-50 no-underline">
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                        </svg>
                                        View topic
                                    </button>
                                    <button
                                        className="inline-flex items-center justify-center rounded-lg border border-purple-500 bg-white px-4 py-2 text-xs font-semibold text-purple-600 transition-all duration-200 hover:bg-purple-50 focus:outline-none focus:ring-2 focus:ring-purple-200 focus:ring-opacity-50"
                                        onClick={() => {
                                            setChapterName(chapter.chapterName)
                                            setUpdateChapterId(chapter.id)
                                        }}>
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0  00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                        Edit
                                    </button>
                                    <button
                                        className="inline-flex items-center justify-center rounded-lg border border-rose-500 bg-white px-4 py-2 text-xs font-semibold text-rose-600 transition-all duration-200 hover:bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-200 focus:ring-opacity-50"
                                        onClick={()=>{
                                            handleDeleteChapter(chapter.id)
                                        }}>
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                        Delete
                                    </button>
                                  </div>
                                </div>
                                <div className="w-full ml-6">
                                    {openChapterId.map((items)=> items === chapter.id && (
                                        <UpdateTopic chapterId={chapter.id} subjectCode={subjectCode}/>
                                    ))}
                                </div>
                            </div>
                            )}
                            </Draggable>
                        ))}
                        {provided.placeholder}
                        </div>
                    )}
                    </div>
                )}
                </Droppable>
            </div>
        </DragDropContext>
        </div>
      </div>
      <StandardBookUploadModal
        open={standardBookModalOpen}
        onClose={() => setStandardBookModalOpen(false)}
        classroomId={id}
      />
    </div>
)}
