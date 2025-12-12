import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios from "axios"
import ErrorPage from '../../../../OtherComponent/Error'
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import UpdateSubTopic from "./UpdateSubTopic"
import SpinnerLoader from "../../../../OtherComponent/SpinnerLoader"

export default function UpdateTopic({chapterId}){

    const [loader, setLoader] = useState(true)
    const [error, setError] = useState(false)
    const [topicName, setTopicName] = useState("") 
    const [topic, setTopic] = useState([])
    const [openChapterId, setOpenChapterId] = useState([])
    const [updateTopicId, setUpdateTopicId] = useState(null)

    const fetchAllTopic = async()=>{
        try{
            const res = await axios.get(`http://localhost:5000/api/faculty/topic/${chapterId}`)
            setTopic(res.data.result)
        }
        catch(e){
            setError(true)
        }
        finally{
            setLoader(false)
        }
    }

    const handleAddTopic = async()=>{
        try{
            const res = await axios.post(`http://localhost:5000/api/faculty/addTopic`,{
                chapterId : chapterId,
                topicName: topicName,
                sequence : topic.length+1
            })
            alert("added sucessfully")
            setTopicName('')
        }
        catch(e){
            alert("Error occured")
        }
        finally{
            fetchAllTopic()
        }
    }

    const handleUpdateTopic = async()=>{
        try{
            const res = await axios.post(`http://localhost:5000/api/faculty/updateTopic`,{
                TopicId : updateTopicId,
                topicName: topicName
            })
            alert("updated sucessfully")
            setTopicName('')
            setUpdateTopicId(null)
        }
        catch(e){
            alert("Error occured")
        }
        finally{
            fetchAllTopic()
        }
    }

    const handleDeleteTopic = async(id)=>{
        try{
            const res = await axios.delete(`http://localhost:5000/api/faculty/deleteTopic/${id}`)
            alert("deleted sucessfully")
        }
        catch(e){
            alert("Error occured")
        }
        finally{
            fetchAllTopic()
        }
    }

    const handleDragEnd = async (result) => {
        const { source, destination } = result;
        // dropped outside list
        if (!destination) return;
        // no position change
        if (source.index === destination.index && source.droppableId === destination.droppableId) return;
        // Make a copy and reorder locally (optimistic update)
        const newTopic = Array.from(topic);
        const [moved] = newTopic.splice(source.index, 1);
        newTopic.splice(destination.index, 0, moved);
        // Prepare payload (array of ids in new order)
        const topicOrder = newTopic.map((t) => t.id);
        try {
            await axios.post(`http://localhost:5000/api/faculty/reorder-topic`, {        
                topicOrder, 
            });
            await fetchAllTopic();
        } 
        catch (err) {
            alert("Could not save new order. Restoring server state.");
            await fetchAllTopic();
        }
    };

    useEffect(()=>{
        fetchAllTopic()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [chapterId])

    if(loader){
        return(<SpinnerLoader />)
    }

    if(error){
        return(<ErrorPage />)
    }

    return(
    <div className="w-full flex flex-col justify-start items-center">   
        <div className="mx-auto w-full mt-6">
            <div className="bg-white rounded-2xl  border border-slate-200 overflow-hidden">
            <div className="p-4">
                <div className="mb-6 bg-yellow-50 rounded-xl py-2 px-6 border border-slate-200">
                <h3 className="text-sm font-semibold text-slate-800 mb-1 ml-2">New Topic
                </h3>
                <div className="flex flex-col gap-4 sm:flex-row">
                    <div className="flex-1">
                    <input
                        type="text"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                        placeholder="Enter topic name"
                        value={topicName}
                        onChange={(e) => setTopicName(e.target.value)}
                    />
                    </div>
                    {updateTopicId ? (
                    <button
                        className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus:outline-none focus:ring-3 focus:ring-emerald-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={handleUpdateTopic}
                        disabled={!topicName.trim()}>
                        Update Topic
                    </button> ) :
                    (<button
                        className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus:outline-none focus:ring-3 focus:ring-emerald-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={handleAddTopic}
                        disabled={!topicName.trim()}>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Topic
                    </button>)}
                </div>
              </div>
            </div>

            <DragDropContext onDragEnd={handleDragEnd}>
                <div className="ml-6 mb-6">
                <Droppable droppableId="topic-droppable" direction="vertical" type="TOPIC">
                {(provided) => (
                    <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                    {topic.length === 0 ? (
                        <div className="text-center py-12">
                        <div className="text-slate-400 mb-3"></div>
                        <p className="text-slate-500 font-medium">No topic added yet</p>
                        <p className="text-slate-400 text-sm mt-1">Add your first topic</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-200">
                        {topic.map((t, index) => (
                            <Draggable key={t.id} draggableId={`topic-${t.id}`} index={index}>
                            {(dragProvided, dragSnapshot) => (
                                <div
                                ref={dragProvided.innerRef}
                                {...dragProvided.draggableProps}
                                className="flex flex-col items-center justify-center px-6 py-3 transition-colors duration-150"
                                >
                                <div className="w-full flex items-center justify-between">
                                    <div className="flex items-center">
                                    <div
                                      {...dragProvided.dragHandleProps}
                                      className="w-6 h-6 rounded-full bg-yellow-300 mr-4 flex items-center justify-center cursor-grab"
                                      aria-hidden
                                    >
                                      <svg className="w-3 h-3 text-gray-600" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <circle cx="2" cy="2" r="1" fill="currentColor"/>
                                        <circle cx="6" cy="2" r="1" fill="currentColor"/>
                                        <circle cx="2" cy="6" r="1" fill="currentColor"/>
                                        <circle cx="6" cy="6" r="1" fill="currentColor"/>
                                      </svg>
                                    </div>
                                    <div>
                                        <span className="text-sm font-semibold text-slate-800 block">
                                        {`Topic ${index + 1} - ${t.topicName}`}
                                        </span>
                                    </div>
                                    </div>
                                    <div className="flex gap-2">
                                    <button
                                        onClick={() => {
                                            setOpenChapterId((prev) => {
                                                if (prev.includes(t.id)) return prev.filter((id) => id !== t.id);
                                                return [...prev, t.id];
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
                                            setTopicName(t.topicName)
                                            setUpdateTopicId(t.id)
                                        }}>
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                        Edit
                                    </button>
                                    <button
                                        className="inline-flex items-center justify-center rounded-lg border border-rose-500 bg-white px-4 py-2 text-xs font-semibold text-rose-600 transition-all duration-200 hover:bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-200 focus:ring-opacity-50"
                                        onClick={() => {
                                            handleDeleteTopic(t.id)
                                        }}>
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                        Delete
                                    </button>
                                  </div>
                                </div>
                                {openChapterId.map((items)=> items === t.id && (
                                    <UpdateSubTopic key={`sub-${t.id}`} topicId={t.id} />
                                ))}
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
    </div>
)}