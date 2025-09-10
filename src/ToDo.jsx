function ToDo() {
    function call(){
        alert("function called")
    }
    return (
        <div>
            <img src="flag.jpg"
                alt="Indian flag"
                span="in"
                class="Photo"
            />
            <button onClick={call}>click me</button>
        </div>

    )
}
export default ToDo;