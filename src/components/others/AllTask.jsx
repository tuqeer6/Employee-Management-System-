import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";
const AllTask = () => {
  const authData = useContext(AuthContext);

  console.log(authData.employees);
  return (
    <div className="bg-[#1C1C1C] p-5 mt-5 rounded h-80 ">
             <div className="bg-emerald-500 mb-2 py-2 px-4 flex justify-between rounded">
            <h2  className="w-1/5 ">Name</h2>
            <h3 className="w-1/5 ">New Task</h3>
            <h5 className="w-1/5 ">Active Task</h5>
             <h5 className="w-1/5 ">completed</h5>
             <h5 className="w-1/5 ">failed</h5>
          </div>
     
   <div className="h-[80%] overflow-auto">
       {authData.employees.map((val,idx) => {
        return (
          <div key={idx} className=" mb-2 py-2 px-4 flex justify-between rounded border border-emerald-500">
            <h2  className="w-1/5 ">{val.firstName}</h2>
            <h3 className="w-1/5 text-blue-600">{val.taskCounts.new}</h3>
            <h5 className="w-1/5 text-yellow-600">{val.taskCounts.active}</h5>
             <h5 className="w-1/5 text-green-600">{val.taskCounts.completed}</h5>
              <h5 className="w-1/5 text-red-600">{val.taskCounts.failed}</h5>
          </div>
        );
      })}
   </div>
    </div>
  );
};

export default AllTask;
