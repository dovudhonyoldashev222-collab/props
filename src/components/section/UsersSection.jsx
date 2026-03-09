import "./usersSection.css";
import User from "./User";
import { useState } from "react";

const UsersSection = ({users}) => {
  return (

    <section className="users-section">
      <h1 className="title">Users List</h1>
      <div className="container">
        {users.map((user,i) =>(
          <User key={user.id} user={user} i={i} />
        )

        )}

       
      </div>
    </section>
  );
};

export default UsersSection;
