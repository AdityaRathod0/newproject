import Card from "./Card";


function Cardlist(props){
    const profile = props.profile1;
    console.log(profile);
    return(
<>
<p>This is Cradlist</p>
{/* <Card {...profile[0]}/>
<Card {...profile[1]}/>
<Card {...profile[2]}/>
<Card {...profile[3]}/>
<Card {...profile[4]}/>
<Card {...profile[5]}/> */}

{
    profile.map((p,ind)=>{
        return <Card {...p} key={ind}/>
    })
}

</>
    )
}
export default Cardlist;