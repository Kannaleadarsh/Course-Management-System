import axios from "axios";
import React,{ useState} from 'react'
import CourseCard from "../Components/CourseCard";

const Course = () => {
    let [allCourses, setAllCourses]= useState(null)
    let getAllCourses = async()=>{
        let res = await axios.get('http://localhost:5000/courses');
        setAllCourses(res.data)
    };
    getAllCourses();
  return (
    <div className="flex flex-wrap gap-10 justify-center pt-10"> 
        {allCourses?.map((courses)=>{
            return <CourseCard course={Course} />

        })}
      
    </div>
  )
}

export default Course
