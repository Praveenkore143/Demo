function App() {
  const name = "praveen kore"
  const userObj = {
    name: "praveen",
    email: "praveen@gmail.com",
    age: "22",
  }
  const userArray = ['praveen', 'mangesh', 'rohan']
  function fruit() {
    return "Apple"
  }
  function sum(a, b) {
    return a + b
  }
  function operation(a, b, op) {
    if (op == "+")
      return a + b;
    else if (op == "-") {
      return a - b;
    }
    else {
      return a * b;
    }
    const path = "flag.jpg"

  }
  let path = "flag.jpg"

  return (
    <div>
      {userObj.email}
      <h1>{name}</h1>
      <h1>{fruit()}</h1>
      <h1>{sum(10, 10)}</h1>
      <h1>{operation(10, 10, "*")}</h1>
      <h1>{userArray[1]}</h1>
      <input type='text' value={name} />
      <br />
      <img
        src={path}
      />

      <ToDo />
    </div>
  )
}
export default App