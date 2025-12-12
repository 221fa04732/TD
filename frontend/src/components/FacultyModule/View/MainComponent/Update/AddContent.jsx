import { useParams } from "react-router-dom";

export default function AddContent(){

  const { id } = useParams()
  
  console.log("Chapter ID:", id);

    return(<div className="flex min-h-screen justify-center items-center">
        Add content
    </div>)
}