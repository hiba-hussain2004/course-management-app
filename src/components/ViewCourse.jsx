import axios from 'axios'
import React, { useEffect, useState } from 'react'
import CourseNavigation from './CourseNavigation'

const ViewCourse = () => {
    const [data,changeData]=useState([])

    const fetchData =()=>{

        axios.get(" https://host-demo-app.onrender.com/api/courses").then(
            (response)=>{
                changeData(response.data)
            }
        ).catch()

    }
    useEffect(
        ()=>{
            fetchData()
        },[]
    )
  return (
    <div>
        <CourseNavigation/>
        <div className="container mt-4">
        <h2 className="text-center mb-4">View All Course</h2>

        <table className="table table-striped">
          <thead>
            <tr>
              <th> Course Name</th>
              <th> Created At</th>
              <th> Duration</th>
              <th> Fee</th>
              <th> ID</th>
              <th>  Mode </th>
              <th> Trainer</th>
             
              
              
              
              
              
            </tr>
          </thead>

          <tbody>
            {
              data.map(
                (value,index)=>{
                  return (
              <tr>
              <td>{value.course_name}</td>
              <td>{value.created_at}</td>
              <td>{value.duration}</td>
              <td>{value.fee}</td> 
              <td>{value.id}</td> 
              <td>{value.mode}</td> 
              <td>{value.trainer}</td> 
              
               
            </tr>

                  )
                }
              )
            }
            
           
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ViewCourse