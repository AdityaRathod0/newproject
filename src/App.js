import { useState } from "react";
import Cardlist from "./Cardlist"
import data from './data.json';
import Search from "./Search";

function App(){
    // const profile = data.products;
    const [profile,setProfile]= useState(data.products);

    const user =(username)=>{
        console.log(username);
       const data1 = data.products.filter((u)=>{return u.login.toLocaleLowerCase().includes(username.toLowerCase())});
       setProfile(data1);
    }
 

    console.log(profile);
    return(
        <>
        <p>This is App Components</p>
        <Search user1={user} />
        <Cardlist profile1 = {profile} />
        </>
    )
}
export default App;