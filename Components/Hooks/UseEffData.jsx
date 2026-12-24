import { useEffect, useState } from "react";

function UseEffData() {

  const [users, setUsers] = useState([])

  useEffect(() => {

    fetch("https://api.fake-rest.refine.dev/events")
      .then((respo) => {
        return respo.json();
      })
      .then((data) => {
        setUsers(data);
      })

  }, [])

  return (
    <div>
      <h1>Data Fetching...</h1>
      {
        users.map((user) => {
          return <p key={user.id}>{user.title}</p>
        })
      }
    </div>
  )
}

export default UseEffData;
