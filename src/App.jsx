import React, { useState } from 'react'

export default function App() {
  const students = [
    { id: 1, name: "Akhil Kumar" },
    { id: 2, name: "Sneha Reddy" },
    { id: 3, name: "Rahul Sharma" },
    { id: 4, name: "Divya Patel" },
  ];

  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((student) =>
    student.name.includes(search)
  );
  return (
    <div>
      <h2>Student List</h2>

      <input
        type="text"
        placeholder="Search student"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <li>
        {filteredStudents.map((student) => (
          <li key={student.id}>
            {student.name}
          </li>
        ))}
      </li>
    </div>
  )
}
