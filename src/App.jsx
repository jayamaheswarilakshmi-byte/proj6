import { useState } from "react";

function App() {
  const [courses, setCourses] = useState([
    "React",
    "JavaScript",
    "Python"
  ]);
  const [newCourse, setNewCourse] = useState("");
  const [search, setSearch] = useState("");

  // Add course
  const addCourse = () => {
    if (newCourse.trim() !== "") {
      setCourses([...courses, newCourse]);
      setNewCourse("");
    }
  };

  // Remove course
  const removeCourse = (index) => {
    const updatedCourses = courses.filter((_, i) => i !== index);
    setCourses(updatedCourses);
  };

  // Search courses
  const filteredCourses = courses.filter((course) =>
    course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Course Manager</h1>

      {/* Add Course */}
      <input
        type="text"
        placeholder="Enter course name"
        value={newCourse}
        onChange={(e) => setNewCourse(e.target.value)}
      />
      <button onClick={addCourse}>Add Course</button>

      <br /><br />

      {/* Search Course */}
      <input
        type="text"
        placeholder="Search course"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h3>Course List</h3>

      {filteredCourses.length > 0 ? (
        <ul>
          {filteredCourses.map((course, index) => (
            <li key={index}>
              {course}
              <button
                onClick={() => removeCourse(index)}
                style={{ marginLeft: "10px" }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No courses found</p>
      )}
    </div>
  );
}

export default App;