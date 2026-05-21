
function Sprinkles(props){
return(
    <div className="sprinkles">
        <p>Name: {props.name}</p>
        <p>Age: {props.age}</p>
        <p>Is She Hungry: {props.isHungry ? "Yes" : "No"}</p>
    </div>
);
}

export default Sprinkles;