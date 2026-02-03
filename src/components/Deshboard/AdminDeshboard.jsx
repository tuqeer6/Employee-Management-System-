import AllTask from "../others/AllTask";
import CreateTask from "../others/CreateTask";
import Header from "../others/Header";

const AdminDeshboard = ({data}) => {
  return (
    <div className="h-screen w-full p-10 ">
      <Header  data={data}/>
      <CreateTask data={data}/>
      <AllTask data={data} />
    </div>
  );
};

export default AdminDeshboard;
