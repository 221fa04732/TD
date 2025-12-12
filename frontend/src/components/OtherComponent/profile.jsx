import { useEffect, useState } from "react"
import axios from "axios"
import Loader from './Loader'
import ErrorPage from './Error'


export default function Profile(){

    const [loader, serLoader] = useState(true)
    const [error, setError] = useState(false)
    const [role, setRole] = useState(null)
    const [data, setData] = useState([])

    const fetchAdminData = async () => {

    }

    const fetchFacultyData = async () => {

    }

    const fetchStudentData = async () => {

    }

    useEffect(()=>{
        const userInfo = JSON.parse(localStorage.getItem("userState"))
        setRole(userInfo.role)
        if(role === 'admin'){
            fetchAdminData()
        }
        else if(role === 'faculty'){
            fetchFacultyData()
        }
        else if(role === 'student'){
            fetchStudentData()
        }
        else{
            setError(true)
        }
    }, [])

    
    if(loader){
        return <Loader />
    }

    if(error){
        return <ErrorPage />
    }

    if(role === 'admin'){
        return(<div>
            <h1 className="text-2xl font-bold mb-4">Admin Profile</h1>
        </div>)
    }

    if(role === 'faculty'){
        return(<div>
            <h1 className="text-2xl font-bold mb-4">Faculty Profile</h1>
        </div>)
    }

    if(role === 'student'){
        return(<div>
            <h1 className="text-2xl font-bold mb-4">Student Profile</h1>
        </div>)
    }

    return <ErrorPage />
}