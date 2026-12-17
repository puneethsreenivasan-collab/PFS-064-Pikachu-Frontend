// import { createContext, useState } from "react";

// export const UserContext = createContext(); // store

// const UserProvider = ({Children}) => {
//   let [username, SetuserName] = useState(null);

//   const login = (user) => {
//     SetuserName(user);
//   };

//   const logout = () => {
//     SetuserName(null);
//   };

//   return (
//     <UserContext.Provider value={{ username, login, logout }}>
//       {Children}
//     </UserContext.Provider>
//   );
// };

// export default UserProvider;




import { createContext, useState } from "react";

export const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [username, setUserName] = useState(null);

  const login = (user) => {
    setUserName(user);
  };

  const logout = () => {
    setUserName(null);
  };

  return (
    <UserContext.Provider value={{ username, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
