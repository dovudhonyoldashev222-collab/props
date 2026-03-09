const User = ({user, i}) => {

  return (
    <div className="user">
      <span>No {i + 1}</span>
      <p className="user-fullname">{user.fullname}</p>
    </div>
  );
};

export default User;