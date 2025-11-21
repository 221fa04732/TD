import { useState, useEffect } from "react";
import axios from "axios";
import "./ShowFaculty.css"

export default function ShowFaculty() {
  const [faculty, setFaculty] = useState([]);

  const fetchFaculty = async () => {
    try {
      const res = await axios.get("http://192.168.10.202:5000/api/fetch-faculties");
      setFaculty(res.data);
    } catch (e) {
      setFaculty([]);
    }
  };

  useEffect(() => {
    fetchFaculty();
  }, []);

  return (
    <div className="faculty-container">
      <h2>Faculty List</h2>
      <table className="faculty-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Photo</th>
            <th>Name</th>
          </tr>
        </thead>
        <tbody>
          {faculty.map((data) => (
            <tr key={data.id}>
              <td>{data.id}</td>
              <td><img src={`http://192.168.10.202:5000/api/faculty/image/${data.name}`} alt={data.name} className="faculty-img" /></td>
              <td>{data.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}