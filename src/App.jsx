// 1) Import React and useState hook for state management
import React, { useState } from "react";
// 2) Import the CSS file for basic styling (you already have App.css from earlier)
import "./App.css";

// 3) Default export of our top-level React component
export default function App() {
  // ---------------------------
  // STATE: Array of OBJECTS
  // ---------------------------
  // 4) students is an ARRAY; each element is an OBJECT with id, name, dept
  // 5) This initial data helps students see the table render immediately
  const [students, setStudents] = useState([
    { id: 1, name: "Aarav", dept: "CSE" },
    { id: 2, name: "Bhavana", dept: "IT" },
    { id: 3, name: "Charan", dept: "ECE" },
  ]);

  // ---------------------------
  // STATE: Form (one OBJECT)
  // ---------------------------
  // 6) newStudent holds the input values while typing (controlled inputs)
  const [newStudent, setNewStudent] = useState({ name: "", dept: "" });

  // ---------------------------------------------------------
  // HANDLER: Add a new student (OBJECT) into the array state
  // ---------------------------------------------------------
  const addStudent = (e) => { // 7) 'e' is the form submit event (React synthetic event)
    e.preventDefault();       // 8) Prevent full page reload (default form behavior)

    // 9) Basic validation: ensure both fields are filled
    if (!newStudent.name || !newStudent.dept) {
      alert("Please fill all fields");
      return; // 10) Stop here if invalid
    }

    // -----------------------------
    // UNIQUE ID GENERATION (No dup)
    // -----------------------------
    // 11) Collect all current IDs → students.map(s => s.id)
    // 12) Math.max(...ids, 0) gives the current maximum (0 covers empty array)
    // 13) + 1 makes the next ID strictly larger than any existing ID
    const nextId = Math.max(...students.map((s) => s.id), 0) + 1;

    // 14) Build a clean new OBJECT to add
    const next = {
      id: nextId,                              // 15) Unique ID
      name: newStudent.name.trim(),            // 16) trim() removes extra spaces
      dept: newStudent.dept.trim(),            // 17) also trim department text
    };

    // -----------------------------------------
    // IMMUTABLE UPDATE: create a NEW array copy
    // -----------------------------------------
    // 18) [...students, next] = all previous objects + the new object at the end
    // 19) React sees a new array reference → triggers re-render
    setStudents([...students, next]);

    // 20) Reset the form back to empty strings for the next entry
    setNewStudent({ name: "", dept: "" });
  };

  // ---------------------------------------------------------
  // HANDLER: Delete a student by id
  // ---------------------------------------------------------
  const deleteStudent = (id) => {
    // 21) filter() returns a NEW array that EXCLUDES the matching id
    // 22) This is an immutable update (we don't edit the old array)
    setStudents(students.filter((s) => s.id !== id));
  };

  // 23) JSX (UI) returned by this component
  return (
    <div className="app">
      {/* 24) Page title: keeps the topic clear */}
      <h1>JavaScript Objects & Arrays (Simple Demo)</h1>

      {/* 25) One-line concept statement */}
      <p className="concept">
        <strong>Concept:</strong> An <em>Array</em> holds multiple <em>Objects</em>.{" "}
        Each student is an object with <code>id</code>, <code>name</code>, and{" "}
        <code>dept</code>.
      </p>

      {/* -----------------------------------------
          TABLE: Render the ARRAY of OBJECTS
         ----------------------------------------- */}
      <table>
        <thead>
          <tr>
            <th>ID</th>            {/* 26) Show object.id */}
            <th>Name</th>          {/* 27) Show object.name */}
            <th>Department</th>    {/* 28) Show object.dept */}
            <th>Action</th>        {/* 29) Buttons go here */}
          </tr>
        </thead>
        <tbody>
          {/* 30) Use map() to turn each object into a <tr> row */}
          {students.map((s) => (
            // 31) key={s.id} helps React track which row is which efficiently
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.dept}</td>
              <td>
                {/* 32) Delete button calls our handler with the row's id */}
                <button onClick={() => deleteStudent(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* -----------------------------------------
          FORM: Create a NEW OBJECT and add to ARRAY
         ----------------------------------------- */}
      <form onSubmit={addStudent} className="form">
        {/* 33) Controlled input: value comes from state, onChange updates state */}
        <input
          type="text"
          placeholder="Enter name"
          value={newStudent.name}
          onChange={(e) =>
            // 34) Spread old form object, update only 'name'
            setNewStudent({ ...newStudent, name: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Enter department (e.g., CSE)"
          value={newStudent.dept}
          onChange={(e) =>
            // 35) Spread old form object, update only 'dept'
            setNewStudent({ ...newStudent, dept: e.target.value })
          }
        />

        {/* 36) Submitting the form triggers addStudent() */}
        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}
