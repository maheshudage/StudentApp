import React from "react";
import Table from "./Table";
import { useState } from "react";

const [stdList, setStdList] = useState([]);
  const [Student, setStudent] = useState({
    name: "",
    age: "",
    course: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent((prevStudent) => ({
      ...prevStudent,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    console.log(Student);
  };

const Students = () => {
  return (
    <>
      Enter Name : <input type="text" name="name" onChange={handleChange} />
      <br />
      Enter Age : <input type="number" name="age" onChange={handleChange} />
      <br />
      Enter Course : <input type="text" name="course" onChange={handleChange} />
      <br />
      <button onClick={handleSubmit}>Submit</button>
      <Table std={stdList} />
    </>
  );
};

export default Students;
