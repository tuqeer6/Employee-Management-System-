import { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import AdminDeshboard from "./components/Deshboard/AdminDeshboard";
import EmployeeDeshboard from "./components/Deshboard/EmployeeDeshboard";
import { getLocalStorge, setLocalStorage } from "./utils/localStorage";
import { AuthContext } from "./context/AuthProvider";

const App = () => {
  useEffect(() => {
    //setLocalStorage()
    getLocalStorge();
  },[]);

  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const AuthData = useContext(AuthContext);

 useEffect(()=>{
  const loggedInUser=localStorage.getItem('loggedInUser')

  if(loggedInUser){
   const userData = JSON.parse(loggedInUser)
   setUser(userData.role)
   setLoggedInUserData(userData.data)
  }
 },[])

const handleLogin = (email, password) => {

  const admin = AuthData?.admin?.find(
    (e) => e.email === email && e.password === password
  );

if (admin) {
  setUser("admin");
  setLoggedInUserData(admin); 

  localStorage.setItem(
    "loggedInUser",
    JSON.stringify({ role: "admin", data: admin })
  );
  return;
}
  const employee = AuthData?.employees?.find(
    (e) => e.email === email && e.password === password
  );

  if (employee) {
    setUser("employees");
    setLoggedInUserData(employee);
    localStorage.setItem(
      "loggedInUser",
      JSON.stringify({ role: "employees", data: employee })
    );
    return;
  }

  alert("invalid");
};

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {user == "admin" ? <AdminDeshboard data={loggedInUserData}/> : ""}
      {user == "employees" ? <EmployeeDeshboard data={loggedInUserData} /> : ""}

      {/* <Login/> */}
      {/* <EmployeeDeshboard/> */}
      {/* <AdminDeshboard/> */}
    </>
  );
};

export default App;
