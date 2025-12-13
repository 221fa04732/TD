import { useParams } from "react-router-dom"

export default function Sidebar(){

    const { id } = useParams()
    return(<div>
        {id}
    </div>)
}