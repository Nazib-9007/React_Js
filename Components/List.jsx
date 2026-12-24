const users = [
  { id: 1, name: "John Doe" },
  { id: 2, name: "Alice" },
  { id: 3, name: "Nicol" },
  { id: 4, name: "Bob" },
];

const people = [
  { id: 1, name: "Geeks", age: 30 },
  { id: 2, name: "For", age: 25 },
  { id: 3, name: "Geeks", age: 20 },
];

const companyList = [
  { id: 1, name: "Geeks" },
  { id: 2, name: "For" },
  { id: 3, name: "Geek" }
]

function List() {

  const myFunction = (companyName) => {
    alert(`You clicked on ${companyName}`)
  }

  return (
    <div>

      <h2>This is React list and key concept!</h2>
      <ul>
        {users.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>

      <h2>This is array type person!</h2>
      <ul>
        {people.map((person) => (
          <li key={person.id}>
            Name: {person.name} and Age: {person.age} —{" "}
            {person.age >= 30
              ? `${person.name} is 30 or older`
              : `${person.name} is under 30`
            }
          </li>
        ))}
      </ul>

      <ul>
        {companyList.map((list) => (
          <div key={list.id}>
            <button onClick={() => myFunction(list.name)}>{list.name}</button>
          </div>
        ))}
      </ul>

    </div>
  );
}

export default List;