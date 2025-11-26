function Card(props){
    return(
        <>
  <div className="card card1" style={{width:400}}>
    <img className="card-img-top" src={props.avatar_url} alt="Card image" />
    <div className="card-body">
      <h4 className="card-title">{props.login}</h4>
      <p className="card-text">{props.id}</p>
      <a href={props.html_url} className="btn btn-primary">See Profile</a>
    </div>
  </div>
 
        </>
    )
}

export default Card;