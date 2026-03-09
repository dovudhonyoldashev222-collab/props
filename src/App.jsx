import "./App.css";
import { useState } from "react";
import Header from "./components/header/Header";
import UsersSection from "./components/section/UsersSection";
import Footer from "./components/footer/Footer";

const App = () => {

  const [users, setUsers] = useState([
    { id: 1, fullname: "Anvar sobirov " },
    { id: 2, fullname: "Sarvar sobirov " },
    { id: 3, fullname: "Sardor sobirov " },
    { id: 4, fullname: "Dovudhon yuldashev " },
  ]);
  const [showUsers, setShowUsers] = useState(users);


  function searchByName(value) {
    const filteredUsers = users.filter((user) =>
      user.fullname.toLowerCase().includes(value.toLowerCase())
    );
    setShowUsers(filteredUsers);

  }
  return (
    <div className="wrapper">
      <Header users={showUsers} onSearch={searchByName} />
      {/* pass filtered list, not the full users array, so search works */}
      <UsersSection users={showUsers} />
      <Footer />
    </div>
  );
};

export default App;
