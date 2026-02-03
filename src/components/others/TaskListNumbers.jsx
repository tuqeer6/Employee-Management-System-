import React from "react";

const TaskListNumbers = ({ data }) => {
  return (
    <div className="flex mt-10   gap-5 flex-wrap  ">
      <div className="rounded-xl py-5 px-9  bg-red-400 w-70">
        <h2 className="text-3xl font-semibold">{data.taskCounts.new}</h2>

        <h3 className="text-xl font-medium">New Task</h3>
      </div>
      <div className="rounded-xl py-5 px-9  bg-blue-400 w-70">
        <h2 className="text-3xl font-semibold">{data.taskCounts.completed}</h2>
        <h3 className="text-xl font-medium">Completed </h3>
      </div>
      <div className="rounded-xl py-5 px-9  bg-green-400 w-70">
        <h2 className="text-3xl font-semibold">{data.taskCounts.active}</h2>
        <h3 className="text-xl font-medium">Accepted</h3>
      </div>
      <div className="rounded-xl py-5 px-9  bg-yellow-400 w-70">
        <h2 className="text-3xl font-semibold">{data.taskCounts.failed}</h2>
        <h3 className="text-xl font-medium">Failed Task</h3>
      </div>
    </div>
  );
};

export default TaskListNumbers;
