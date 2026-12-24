export default function Props(props) {
  return (
    <div>
      <h1>Hello 101 Switching Protocols {props.name}</h1>
      <h2>Your age is {props.age}</h2>
      <p>This is {props.course} course</p>
      <ul>
        <h2>HTTP Status Codes: </h2>
        <li>Informational Responses range(1 to 199)</li>
        <li>
          Success Responses range (200 to 299)
          <ol type="i">
            <li>200-ok</li>
            <li>201-Created</li>
            <li>202-Accepted</li>
            <li>203-Non-Authoritative Information</li>
            <li>204-No Content</li>
          </ol>
        </li>
        <li>Redirection message range (300 to 399)</li>
        <li>Client Error responses range (400 to 499)</li>
        <li>Server Error Responses range (500 to 599)</li>
      </ul>
    </div>
  );
}
