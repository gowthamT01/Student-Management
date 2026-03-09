import { useState,useEffect } from "react"
import { Card,Form,Button } from "react-bootstrap"
import { FaUserGraduate } from "react-icons/fa"

function StudentForm({addStudent,updateStudent,editingStudent}){

const [student,setStudent] = useState({
name:"",
email:"",
age:""
})

useEffect(()=>{

if(editingStudent){
setStudent(editingStudent)
}

},[editingStudent])

const handleChange = (e)=>{

setStudent({
...student,
[e.target.name]:e.target.value
})

}

const validate = ()=>{

if(!student.name || !student.email || !student.age){
alert("All fields required")
return false
}

const emailRegex = /\S+@\S+\.\S+/

if(!emailRegex.test(student.email)){
alert("Invalid Email")
return false
}

return true

}

const handleSubmit = (e)=>{

e.preventDefault()

if(!validate()) return

if(editingStudent){
updateStudent(student)
}else{
addStudent(student)
}

setStudent({
name:"",
email:"",
age:""
})

}

return(

<Card className="p-4 shadow-sm mb-4 form-card">

{/* STUDENT LOGO */}

<div className="text-center mb-3">
<FaUserGraduate size={70} color="#101217"/>
</div>

<h5 className="text-center mb-4">
{editingStudent ? "Edit Student" : "Add Student"}
</h5>

<Form onSubmit={handleSubmit}>

<Form.Group className="mb-3">

<Form.Label>Name</Form.Label>

<Form.Control
type="text"
name="name"
value={student.name}
onChange={handleChange}
/>

</Form.Group>

<Form.Group className="mb-3">

<Form.Label>Email</Form.Label>

<Form.Control
type="email"
name="email"
value={student.email}
onChange={handleChange}
/>

</Form.Group>

<Form.Group className="mb-3">

<Form.Label>Age</Form.Label>

<Form.Control
type="number"
name="age"
value={student.age}
onChange={handleChange}
/>

</Form.Group>

<div className="text-center">

<Button type="submit">

{editingStudent ? "Update Student" : "Add Student"}

</Button>

</div>

</Form>

</Card>

)

}

export default StudentForm