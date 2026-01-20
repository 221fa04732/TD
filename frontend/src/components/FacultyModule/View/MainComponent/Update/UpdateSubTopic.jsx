import { useEffect, useState } from "react"
import axios from "axios"
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import SpinnerLoader from "../../../../OtherComponent/SpinnerLoader"
import ComponentError from "../../../../OtherComponent/ComponentError";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
const BASE_URL = process.env.REACT_APP_BASE_URL;


export default function UpdateSubTopic({topicId, subjectCode}){

    const { id } = useParams()
    const [loader, setLoader] = useState(true)
    const [error, setError] = useState(false)
    const [subtopicName, setSubtopicName] = useState("") 
    const [subtopic, setSubtopic] = useState([])
    const [updateSubtopicId, setUpdateSubtopicId] = useState(null)

    const fetchAllSubtopic = async()=>{
        try{
            const res = await axios.get(`${BASE_URL}/api/faculty/subtopic/${topicId}`)
            setSubtopic(res.data.result)
        }
        catch(e){
            setError(true)
        }
        finally{
            setLoader(false)
        }
    }

    const handleAddSubtopic = async()=>{
        try{
            const res = await axios.post(`${BASE_URL}/api/faculty/addSubtopic`,{
                topicId : topicId,
                subtopicName: subtopicName,
                sequence : subtopic.length+1
            })
            alert("added sucessfully")
            setSubtopicName('')
        }
        catch(e){
            alert("Error occured")
        }
        finally{
            fetchAllSubtopic()
        }
    }

    const handleUpdateSubtopic = async()=>{
        try{
            const res = await axios.post(`${BASE_URL}/api/faculty/updateSubtopic`,{
                subtopicId : updateSubtopicId,
                subtopicName: subtopicName
            })
            alert("updated sucessfully")
            setSubtopicName('')
            setUpdateSubtopicId(null)
        }
        catch(e){
            alert("Error occured")
        }
        finally{
            fetchAllSubtopic()
        }
    }

    const handleDeleteSubtopic = async(id)=>{
        try{
            const res = await axios.delete(`${BASE_URL}/api/faculty/deleteSubtopic/${id}`)
            alert("deleted sucessfully")
        }
        catch(e){
            alert("Error occured")
        }
        finally{
            fetchAllSubtopic()
        }
    }

    const handleDragEnd = async (result) => {
        const { source, destination } = result;
        // dropped outside list
        if (!destination) return;
        // no position change
        if (source.index === destination.index && source.droppableId === destination.droppableId) return;
        // Make a copy and reorder locally (optimistic update)
        const newSubTopic = Array.from(subtopic);
        const [moved] = newSubTopic.splice(source.index, 1);
        newSubTopic.splice(destination.index, 0, moved);
        // Prepare payload (array of ids in new order)
        const subtopicOrder = newSubTopic.map((st) => st.id);
        try {
            await axios.post(`${BASE_URL}/api/faculty/reorder-subtopic`, {        
                subtopicOrder, 
            });
        } 
        catch (err) {
            alert("Could not save new order. Restoring server state.");
        }
        finally{
            fetchAllSubtopic()
        }
    };

    useEffect(()=>{
        fetchAllSubtopic()
    }, [topicId])

    if(loader){
        return(<SpinnerLoader />)
    }

    if(error){
        return(<ComponentError />)
    }

    return(
    <div className="w-full flex flex-col justify-start items-center">   
        <div className="mx-auto w-full mt-6">
            <div className="bg-white rounded-2xl  border border-slate-200 overflow-hidden">
            <div className="p-4">
                <div className="bg-green-50 rounded-xl py-2 px-6 border border-slate-200">
                <h3 className="text-sm font-semibold text-slate-800 mb-1 ml-2">New Subtopic
                </h3>
                <div className="flex flex-col gap-4 sm:flex-row">
                    <div className="flex-1">
                    <input
                        type="text"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                        placeholder="Enter subtopic name"
                        value={subtopicName}
                        onChange={(e) => setSubtopicName(e.target.value)}
                    />
                    </div>
                    {updateSubtopicId ? (
                    <button
                        className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus:outline-none focus:ring-3 focus:ring-emerald-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={handleUpdateSubtopic}
                        disabled={!subtopicName.trim()}>
                        Update Subtopic
                    </button> ) :
                    (<button
                        className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus:outline-none focus:ring-3 focus:ring-emerald-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={handleAddSubtopic}
                        disabled={!subtopicName.trim()}>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Subtopic
                    </button>)}
                </div>
              </div>
            </div>

            <DragDropContext onDragEnd={handleDragEnd}>
                <div className="ml-6 mb-6">
                <Droppable droppableId="subtopic-droppable" direction="vertical" type="SUBTOPIC">
                {(provided) => (
                    <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                    {subtopic.length === 0 ? (
                        <div className="text-center py-12">
                        <div className="text-slate-400 mb-3"></div>
                        <p className="text-slate-500 font-medium">No subtopic added yet</p>
                        <p className="text-slate-400 text-sm mt-1">Add your first subtopic</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-200">
                        {subtopic.map((t, index) => (
                            <Draggable key={t.id} draggableId={`subtopic-${t.id}`} index={index}>
                            {(dragProvided, dragSnapshot) => (
                                <Link to={`/facultyindex/addContent/${subjectCode}/${id}/${t.id}`}
                                ref={dragProvided.innerRef}
                                {...dragProvided.draggableProps}
                                className="flex flex-col items-center justify-center py-2 transition-colors duration-150 no-underline hover:bg-green-50">
                                <div className="w-full flex items-center justify-between px-3">
                                  <div className="flex items-center">
                                    <div
                                      {...dragProvided.dragHandleProps}
                                      className="w-6 h-6 rounded-full bg-green-300 mr-4 flex items-center justify-center cursor-grab"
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
                                        {`Subtopic ${index + 1} - ${t.subtopicName}`}
                                        </span>
                                    </div>
                                    </div>
                                    <div className="flex gap-2">
                                    <button
                                        className="inline-flex items-center justify-center rounded-lg border border-purple-500 bg-white px-4 py-2 text-xs font-semibold text-purple-600 transition-all duration-200 hover:bg-purple-50 focus:outline-none focus:ring-2 focus:ring-purple-200 focus:ring-opacity-50"
                                        onClick={() => {
                                            setSubtopicName(t.subtopicName)
                                            setUpdateSubtopicId(t.id)
                                        }}>
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                        Edit
                                    </button>
                                    <button
                                        className="inline-flex items-center justify-center rounded-lg border border-rose-500 bg-white px-4 py-2 text-xs font-semibold text-rose-600 transition-all duration-200 hover:bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-200 focus:ring-opacity-50"
                                        onClick={() => {
                                            handleDeleteSubtopic(t.id)
                                        }}>
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                        Delete
                                    </button>
                                  </div>
                                </div>
                            </Link>)}
                            </Draggable>))}
                        {provided.placeholder}
                        </div>)}
                    </div>)}
                </Droppable>
            </div>
        </DragDropContext>
        </div>
      </div>
    </div>
)}