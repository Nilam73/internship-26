import React from 'react'
import  c from '../assets/image/c.png' 
import c2 from '../assets/image/c2.png'
import java from '../assets/image/java.png'
import javascript from '../assets/image/javascript.png'
import python from '../assets/image/python.png'


const MapDemo10 = () => {
  let booklist = [
    {
      student_id: 1,
      student_name: "jiya",
      course_id: 30,
      course_name: "c",
      course_price: 500,
      image: c
       
      
    },
    {
      student_id: 2,
      student_name: "janavi",
      course_id:20,
      course_name: "c++",
      course_price: 700,
      image:c2

    },
    {
      student_id: 3,
      student_name: "jay",
      course_id: 10,
      course_name: "java",
      course_price: 800,
      image:java
    },
    {
      student_id: 4,
      student_name: "disha",
      course_id: 40,
      course_name: "javascript",
      course_price: 900,
      image:javascript
    },
    {
      student_id: 5,
      student_name: "divya",
      course_id: 50,
      course_name: "python",
      course_price: 850,
      image:python
    }
  ]
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Map Demo 10</h1>
        <table border="2" align='center'className='table table-dark' >
        <thead>
          <tr>
            <th>Student-ID</th>
            <th>Student-Name</th>
            <th>Course-ID</th>
            <th>Course-Name</th>
            <th>Course-Price</th>
            <th>Image</th>
          </tr>
        </thead>
        <tbody>
          {
            booklist.map((booklist,index) => {
              return (
                <tr key={index}>
                  <td>{booklist.student_id}</td>
                  <td>{booklist.student_name}</td>
                  <td>{booklist.course_id}</td>
                  <td>{booklist.course_name}</td>
                  <td>{booklist.course_price}</td>
                  <td>{booklist.image ?(<img src={booklist.image} width="50"/>):(<span>Image is not available </span>)}</td>
                </tr>
              )
            })
          }
        </tbody>
      </table>

    </div>
  )
}

export default MapDemo10
