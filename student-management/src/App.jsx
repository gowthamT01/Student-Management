import { useEffect, useState, useRef } from "react";
import Header from "./components/Header";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import LoadingSpinner from "./components/LoadingSpinner";
import studentsData from "./data/students";
import Footer from "./components/Footer";
function App() {

const [students,setStudents] = useState([])
const [editingStudent,setEditingStudent] = useState(null)
const [loading,setLoading] = useState(true)

const formRef = useRef(null)
const tableRef = useRef(null)

useEffect(()=>{

setTimeout(()=>{
setStudents(studentsData)
setLoading(false)
},1200)

},[])

// SCROLL FUNCTIONS

const scrollToForm = ()=>{
formRef.current.scrollIntoView({behavior:"smooth"})
}

const scrollToTable = ()=>{
tableRef.current.scrollIntoView({behavior:"smooth"})
}

// ADD STUDENT

const addStudent = (student)=>{

student.id = Date.now()
setStudents([...students,student])

}

// UPDATE STUDENT

const updateStudent = (updatedStudent)=>{

const updatedList = students.map((student)=>
student.id === updatedStudent.id ? updatedStudent : student
)

setStudents(updatedList)
setEditingStudent(null)

}

// DELETE STUDENT

const deleteStudent = (id)=>{

const confirmDelete = window.confirm("Delete this student ?")

if(confirmDelete){
setStudents(students.filter((s)=>s.id !== id))
}

}

return (

<div>

<Header
scrollToForm={scrollToForm}
scrollToTable={scrollToTable}
/>

<div className="container mt-4">

<div ref={formRef}>
<StudentForm
addStudent={addStudent}
updateStudent={updateStudent}
editingStudent={editingStudent}
/>
</div>

{loading ? (

<LoadingSpinner/>

) : (

<div ref={tableRef}>
<StudentTable
students={students}
deleteStudent={deleteStudent}
setEditingStudent={setEditingStudent}
/>
</div>

)}

</div>
<Footer 
scrollToForm={scrollToForm}
scrollToTable={scrollToTable}
/>
</div>

);

}

export default App;