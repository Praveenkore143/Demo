function App(){
  const fruits=["apple","banana","mango"];
  const [index,setIndex]=useState(0);
  const handleFruit=()=>{
    setIndex((preIndex)=>(preIndex+1)%fruits.length);
  };
 return(
  <div>
  <h1>{fruits[index]}</h1>
  <button onClick={handleFruit}>change fruit name</button>
  </div>


 )
}
export default App;