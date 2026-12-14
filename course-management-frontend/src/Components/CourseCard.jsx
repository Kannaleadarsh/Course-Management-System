import React from 'react'

const CourseCard = ({course}) => {
    let {id, c_title,c_trainer,c_duration,c_img , c_price,c_description}= course
  return (
    <div>
        <img src={c_img} alt="" />
        <h2>{c_title}</h2>
        <span>{c_trainer}</span>
        <span>{c_duration}</span>
        <span>{c_price}</span>
        <p>{c_description}</p>
      
    </div>
  )
}

export default CourseCard
