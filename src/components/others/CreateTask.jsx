import React, { useState } from "react";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {
  const [taskTitle, settaskTitle] = useState("");
  const [taskDescription, settaskDescription] = useState("");
  const [taskDate, settaskDate] = useState("");
  const [assignto, setassignto] = useState("");
  const [category, setcategory] = useState("");

  const [task, setTask] = useState({});

  const submitHandler = (e) => {
    e.preventDefault();

    const newTask = {
      title: taskTitle,
      description: taskDescription,
      date: taskDate,
      category,
      active: false,
      new: true,
      completed: false,
      failed: false,
    };

    const employees = JSON.parse(localStorage.getItem("employees"));

    employees.forEach((emp) => {
      if (emp.firstName === assignto) {
        emp.tasks.push(newTask);

        emp.taskCounts.new += 1;
      }
    });
    localStorage.setItem("employees", JSON.stringify(employees));

   
    settaskTitle("");
    settaskDescription("");
    settaskDate("");
    setassignto("");
    setcategory("");
  };

  return (
    <div className="mt-5  ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="bg-[#1C1C1C] p-10 flex flex-wrap w-full items-start justify-between"
      >
        <div className="w-1/2">
          <div className="w-3/4">
            <h3>Task Title</h3>
            <input
              value={taskTitle}
              onChange={(e) => {
                settaskTitle(e.target.value);
              }}
              className="px-2 py-1 border-white border rounded-sm w-full placeholder:p-3 mt-0.5"
              type="text"
              placeholder="Enter Task Title"
            />
          </div>
          <div className="mt-3 w-3/4">
            <h3>Date</h3>
            <input
              value={taskDate}
              onChange={(e) => {
                settaskDate(e.target.value);
              }}
              className="px-2 py-1 border-white border rounded-sm w-full placeholder:p-3 mt-0.5"
              type="date"
            />
          </div>
          <div className="mt-3 w-3/4">
            <h3>Assign To</h3>
            <input
              value={assignto}
              onChange={(e) => {
                setassignto(e.target.value);
              }}
              className=" px-2 py-1 border-white border rounded-sm w-full placeholder:p-3 mt-0.5"
              type="text"
              placeholder="Employee Name"
            />
          </div>
          <div className="mt-3 w-3/4">
            <h3>Category</h3>
            <input
              value={category}
              onChange={(e) => {
                setcategory(e.target.value);
              }}
              className="px-2 py-1 border-white border rounded-sm w-full placeholder:p-3 mt-0.5"
              type="text"
              placeholder="Design, Development etc"
            />
          </div>
        </div>

        <div className="w-1/2">
          <div className="mt-3">
            <h3>Description</h3>

            <textarea
              value={taskDescription}
              onChange={(e) => {
                settaskDescription(e.target.value);
              }}
              className="px-3 py-2 border-white border rounded-sm w-full h-40 placeholder:p-2 mt-0.5"
              placeholder="Enter Description Here"
              name=""
              id=""
            ></textarea>
          </div>

          <button className="bg-green-500 w-full py-2 rounded-sm mt-3">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
