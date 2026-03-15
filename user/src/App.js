import { useState, useReducer } from "react";
import "./App.css";
import Input from './components/Input';
import { userReducer } from './reducers/userReducer';
function App() {
  const data = {
    name: "",
    email: "",
    password: ""
  };
  const [addUser, setAddUser] = useState("");
  const [user, userDispatch] = useReducer(userReducer, data);
  return (
    <div className="App">
      <div className="user-section">
        <h2 className="form-title">User Form</h2>
        <Input
          placeholder="Name"
          value={user.name}
          onChange={(e) =>
            userDispatch({
              type: "setName",
              payload: e.target.value,
            })
          }
        />
        <Input
          placeholder="Email"
          value={user.email}
          onChange={(e) =>
            userDispatch({
              type: "setEmail",
              payload: e.target.value,
            })
          }
        />
        <Input
          placeholder="Password"
          value={user.password}
          onChange={(e) =>
            userDispatch({
              type: "setPassword",
              payload: e.target.value,
            })
          }
        />
        <button
          onClick={() => {
            setAddUser(user);
            userDispatch({ type: "empty" });
          }}
        >
          Add
        </button>
        {addUser && (
          <div className="user_page">
            <h3>User Info</h3>
            <p>Name: {addUser.name}</p>
            <p>Email: {addUser.email}</p>
            <p>Password: {addUser.password}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
