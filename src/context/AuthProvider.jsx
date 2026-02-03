import  { createContext, useEffect, useState } from 'react'
import { getLocalStorge } from '../utils/localStorage'


export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userData, setuserData] = useState({
    employees: [],
    admin: [],
  });

  useEffect(() => {
    const { employees, admin } = getLocalStorge();
    setuserData({ employees, admin });
  }, []);

  return (
    <AuthContext.Provider value={userData}>
      {children}
    </AuthContext.Provider>
  );
};


export default AuthProvider;


