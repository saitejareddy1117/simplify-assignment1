import React, { useEffect, useState } from "react";
import Card from "./components/Card";
import "./App.css";

const App = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  return (
    <div className="app">
      <div className="card-list">
        {users.map((user) => (
          <Card
            key={user.id}
            name={user.name}
            email={user.email}
            phone={user.phone}
            company={user.company.name}
            website={user.website}
            address={`${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`}
            image={`https://avatars.dicebear.com/api/avataaars/${user.username}.svg`}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
