
import profilePic from "./assets/crazyCats.jpg";


function Card(){
return(
    <div className="card">
        <img  className="card-image" src={profilePic} alt="profile picture"></img>
        <h2 className="card-title">Sprinkles</h2>
        <p className="card-text">Tabby On White</p>
    </div>
);
}

export default Card;