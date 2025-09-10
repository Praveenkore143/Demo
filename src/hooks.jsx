function App(){
  const fruits=["Apple","mango","Banana"];
  const [index,setIndex]=useState(0);
  const handleFruit=()=>{
    setIndex((prevIndex)=>(prevIndex+1));
  };
  const handleFruits=()=>{
    setIndex((prevIndex)=>(prevIndex-1));
  };
  return(
    <div>
      <h1>{fruits[index]}</h1>
      <button onClick={handleFruit}>Change fruit name</button>
      <button onClick={handleFruits}>previous fruit</button>
    </div>
  );
}
export default App;