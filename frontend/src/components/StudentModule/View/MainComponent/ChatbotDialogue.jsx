import * as React from 'react';
import { useRef, useEffect } from 'react';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { FaRobot  } from "react-icons/fa";
import axios from 'axios';
const BASE_URL = process.env.REACT_APP_BASE_URL;

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
  },
}));

export default function ChatbotDilogue({subjectName, topicName, level}) {
  const scrollRef = useRef(null)
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState(`In the course of ${subjectName}, explain about ${topicName}. Assume that I am at ${level} learner.`)
  const [previousChat, setPreviousChat] = React.useState([])
  const [loader, setLoader] = React.useState(false)

  const handleChat = async () => {
    if (query === '') {
        alert('Query field is missing')
        return
    }

    setLoader(true)

    try {
        setPreviousChat(prev => [
        ...prev,
        { msg: query, system: 'user' }
        ])

        const res = await axios.post(`${BASE_URL}/api/student/chat`, {
            query : query,
            previousChat : previousChat
        })

        setQuery('')

        setPreviousChat(prev => [
        ...prev,
        { msg: res.data.answer, system: 'ai' }
        ])
    }
    catch (e) {
        setPreviousChat(prev => [
        ...prev,
        { msg: 'server error', system: 'ai' }
        ])
    }
    finally {
        setLoader(false)
    }
}


  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const scrollBottom = () =>{
    if(loader && scrollRef && scrollRef.current)
    scrollRef.current.scrollTop = scrollRef.current?.scrollHeight
  }

    useEffect(()=>{
        scrollBottom()
    }, [loader])

  return (
    <React.Fragment>
        <button onClick={handleClickOpen} className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:opacity-90 transition shadow-md">
            <FaRobot className="text-lg" />
            <span>AI Generated Content</span>
        </button>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}>
        <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
          E-learning Chatbot
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={(theme) => ({
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}>
          <CloseIcon />
        </IconButton>
        <DialogContent dividers>
            <div ref={scrollRef} className="h-64 min-w-[568px] overflow-y-auto p-4 flex flex-col gap-3">
                {previousChat.length === 0 && !loader ? (
                <div className="w-full h-full flex flex-col justify-center items-center gap-1 bg-gray-300 rounded-md">
                    <div className="font-semibold">Learn with E-Learning AI Chatbot</div>
                    <div className="text-xs text-gray-600">
                    To start learning with E-learning AI chatbot, send us your first prompt.
                    </div>
                </div>
                ) : (
                <>
                    {/* CHAT MESSAGES */}
                    {previousChat.map((chat, index) => (
                    <div
                        key={index}
                        className={`flex ${
                        chat.system === "user" ? "justify-end" : "justify-start"
                        }`}
                    >
                        <div
                        className={`max-w-[75%] px-4 py-2 rounded-lg text-sm whitespace-pre-wrap ${
                            chat.system === "user"
                            ? "bg-blue-500 text-white rounded-br-none"
                            : "bg-gray-200 text-black rounded-bl-none"
                        }`}
                        >
                        {chat.msg}
                        </div>
                    </div>
                    ))}

                    {/* AI TYPING LOADER */}
                    {loader && (
                    <div className="flex justify-start">
                        <div className="bg-gray-200 text-black px-4 py-2 rounded-lg rounded-bl-none text-sm flex items-center gap-2">
                        <span className="animate-pulse">thinking..</span>
                        </div>
                    </div>
                    )}
                </>
                )}
            </div>
        </DialogContent>
        <DialogActions>
            <div className='w-full flex gap-2'>
                <input 
                  type="text" 
                  className='w-full border border-black rounded-lg px-2' 
                  value={query} onChange={(e)=>{setQuery(e.target.value)}}/>
                <button onClick={handleChat} className='border border-black text-black bg-blue-300 hover:bg-blue-200'>
                    Ask
                </button>
            </div>
          
        </DialogActions>
      </BootstrapDialog>
    </React.Fragment>
  );
}
