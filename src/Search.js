import { useRef, useState } from "react";

function Search(props){
    // const username =useRef();
    const[username,setUsername] = useState('Aditya');

    const onSubmitHandler = (event)=>{
        event.preventDefault();
        props.user1(username);
        // console.log(username.current.value);
    }
    const onChangeHandler = (event)=>{
        setUsername(event.target.value);
        // console.log(username);
    }
    return(
        <>
        <form onSubmit={onSubmitHandler}>
         {/* <input
         ref={username}
           /> */}
           <input
           value={username}
           onChange={onChangeHandler}
           
           />
           <button>Search</button>
        </form>
        </>
    )
}
export default Search;