
function Food(){

    const food1 = "Dry Food";
    const food2 = "Fancy Feast";
    const food3 = "Random Bug Found On The Floor";

    return(
        <ul>
            <li>{food3.toUpperCase()}</li>
            <li>{food1.toUpperCase()}</li>
             <li>{food2.toUpperCase()}</li>
        </ul>
    );
}

export default Food;

//normally if youre adding javascript code inside the return statement you would use curly braces , but outside of the return statement you dont .
