import { Table, Button, Form } from "react-bootstrap"
import { useState } from "react"
import { FaEdit, FaTrash } from "react-icons/fa"
import { exportStudentsToExcel } from "../utils/exportExcel"

function StudentTable({ students, deleteStudent, setEditingStudent }) {

  const [search, setSearch] = useState("")
  const [sortField, setSortField] = useState("")
  const [sortOrder, setSortOrder] = useState("asc")
  const [currentPage, setCurrentPage] = useState(1)

  const rowsPerPage = 5

  // SEARCH FILTER
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase())
  )

  // SORT FUNCTION
  const sortedStudents = [...filteredStudents].sort((a, b) => {

    if (!sortField) return 0

    const valueA = a[sortField]
    const valueB = b[sortField]

    if (sortOrder === "asc") {
      return valueA > valueB ? 1 : -1
    } else {
      return valueA < valueB ? 1 : -1
    }

  })

  const handleSort = (field) => {

    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortOrder("asc")
    }

  }

  // PAGINATION
  const indexOfLast = currentPage * rowsPerPage
  const indexOfFirst = indexOfLast - rowsPerPage

  const currentStudents = sortedStudents.slice(indexOfFirst, indexOfLast)

  const totalPages = Math.ceil(sortedStudents.length / rowsPerPage)

  return (

    <div className="glass-card p-4">

      <div className="d-flex justify-content-between mb-3">

        <h5 className="fw-bold text-black">Student List</h5>

        <Button
          variant="success"
          onClick={() => exportStudentsToExcel(students)}
        >
          Download Excel
        </Button>

      </div>

      <Form.Control
        type="text"
        placeholder="Search student..."
        className="mb-3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Table striped bordered hover responsive className="text-center align-middle">

        <thead className="table-dark">

          <tr>

            <th>#</th>

            <th onClick={() => handleSort("name")} style={{cursor:"pointer"}}>
              Name
            </th>

            <th onClick={() => handleSort("email")} style={{cursor:"pointer"}}>
              Email
            </th>

            <th onClick={() => handleSort("age")} style={{cursor:"pointer"}}>
              Age
            </th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {currentStudents.map((student, index) => (

            <tr key={student.id}>

              <td>{indexOfFirst + index + 1}</td>

              <td>{student.name}</td>

              <td>{student.email}</td>

              <td>{student.age}</td>

              <td>

                <Button
                  size="sm"
                  variant="warning"
                  className="me-2"
                  onClick={() => setEditingStudent(student)}
                >
                  <FaEdit/>
                </Button>

                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => deleteStudent(student.id)}
                >
                  <FaTrash/>
                </Button>

              </td>

            </tr>

          ))}

        </tbody>

      </Table>

      {/* Pagination */}

      <div className="d-flex justify-content-center mt-3">

        {Array.from({ length: totalPages }, (_, i) => (

          <Button
            key={i}
            size="sm"
            className="me-2"
            variant={currentPage === i + 1 ? "primary" : "outline-primary"}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </Button>

        ))}

      </div>

    </div>

  )
}

export default StudentTable