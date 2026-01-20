import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
const BASE_URL = process.env.REACT_APP_BASE_URL;


export default function LocalContent(){

    const [nptelSubCode, setNptelSubCode] = useState('')
    const [npteltitle, setNptelTitle] = useState('')
    const [vfstrsubCode, setVfstrSubCode] = useState('')
    const [vfstrtitle, setVfstrTitle] = useState('')
    const [subject, setSubject] = useState([]);

    const fetchSubject = async () => {
        try {
            const res = await axios.get("http://localhost:4000/api/admin/subjects");
            setSubject(res.data);
        } 
        catch (e) {
            alert("error occurred while fetching subject list");
        }
    };

    useEffect(() => {
        fetchSubject();
    }, []);

    const handleAddNptelVideo = async () => {
        if(!nptelSubCode || !npteltitle){
            alert('Missing field')
            return;
        }
        try {
            const res = await axios.post(`${BASE_URL}/api/admin/add-nptel-videos`,{
                title : npteltitle,
                subCode : nptelSubCode
            })
            alert('NPTEL Video added')
        }
        catch(e){
            alert('Server error')
        }
    }

     const handleAddVfstrVideo = async () => {
        if(!vfstrsubCode || !vfstrtitle){
            alert('Missing Field')
            return;
        }
        try {
            const res = await axios.post(`${BASE_URL}/api/admin/add-vfstr-videos`,{
                title : vfstrtitle,
                subCode : vfstrsubCode
            })
            alert('VFSTR Video added')
        }
        catch(e){
            alert('Server error')
        }
    }

  return (<div className="min-h-screen flex flex-col justify-start items-center">
      <div className="w-11/12 flex justify-end items-center py-3 bg-white">
        <Link 
          to="/adminindex" 
          className="group inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition-all duration-200 hover:bg-indigo-100 hover:text-indigo-800 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1">
          <svg className="w-4 h-4 transition-transform duration-200 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span>Admin Dashboard</span>
          <svg className="w-4 h-4 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>

      {/* nptel_videos.  */}
      <div className="mx-auto w-11/12 mb-16">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="bg-yellow-400/70 px-6 py-3">
            <h2 className="text-2xl font-bold text-white">
              Add NPTEL Videos
            </h2>
          </div>
          <div className="p-6">
            {/* Registration Form */}
            <div className="mb-8 bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h3 className="text-sm font-semibold text-slate-800 mb-4">
                Add New Nptel Videos
              </h3>
              <div  className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 ml-2">
                      Select subject<span className="text-red-500">*</span>
                    </label>
                    <select onChange={(e)=>{setNptelSubCode(e.target.value)}} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400">
                        <option value={''}>-- select subject --</option>
                        {subject.map((item)=>(
                            <option key={item.id} value={item.subjectCode}>{item.subjectName}</option>
                        ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 ml-2">
                      Video Title<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="username"
                      value={npteltitle}
                      placeholder="Enter faculty code"
                      onChange={(e)=>{setNptelTitle(e.target.value)}}
                      required
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                    />
                  </div>
                </div>
                <button onClick={()=>{
                        handleAddNptelVideo()
                    }}
                  className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus:outline-none focus:ring-3 focus:ring-emerald-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto">Add Video
                </button>
              </div>
            </div>
              </div>
            </div> 
        </div> 
        
        
        {/* vfstr_video  */}
        <div className="mx-auto w-11/12 mb-16">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="bg-yellow-400/70 px-6 py-3">
            <h2 className="text-2xl font-bold text-white">
              Add VFSTR Videos
            </h2>
          </div>
          <div className="p-6">
            {/* Registration Form */}
            <div className="mb-8 bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h3 className="text-sm font-semibold text-slate-800 mb-4">
                Add New Vfstr Videos
              </h3>
              <div  className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 ml-2">
                      Select subject<span className="text-red-500">*</span>
                    </label>
                    <select onChange={(e)=>{setVfstrSubCode(e.target.value)}} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400">
                        <option value={''}>-- select subject --</option>
                        {subject.map((item)=>(
                            <option key={item.id} value={item.subjectCode}>{item.subjectName}</option>
                        ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 ml-2">
                      Video Title<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="username"
                      value={vfstrtitle}
                      placeholder="Enter faculty code"
                      onChange={(e)=>{setVfstrTitle(e.target.value)}}
                      required
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                    />
                  </div>
                </div>
                <button onClick={()=>{
                    handleAddVfstrVideo()
                }}
                  className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus:outline-none focus:ring-3 focus:ring-emerald-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto">Add Video
                </button>
              </div>
            </div>
              </div>
            </div> 
        </div> 
    </div>
)}