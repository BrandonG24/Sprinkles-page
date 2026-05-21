

 function Button(){
    
     //let count= 0;
     // const handleClick = (name) => {
     //     if (count <3){
     //         count++;
     //         console.log(`${name} I NEED FOOD RIGHT NOW ${count} times/s`)
     //     }
     //     else {
     //         console.log(`${name} THIS IS THE 4TH TIME TELLING YOU TO FEED ME !!!`);
     //     }
     // };
     //return(<button onClick={() => handleClick("HUMAN")}>click me 🐈</button>);
     // THIS FOR ANOTHER FUNCTION FOR WHEN THE BUTTON IS CLICKED  MORE THAT 4 TIMES

      //the "e" is for event sorta like a button function we did this on the pac man game 
     const handleClick = (e) => e.target.textContent = " FEED ME NOW !!! 😾";

     return(<button onClick={(e) => handleClick(e)}>click me 🐈</button>);

 // if you need to click the button twice to change what it says or command it to be clicked twice for it to work on any situation 
 // you need to add the "onDoubleClick" ..... return(<button onDoubleClick={(e) => handleClick(e)}>click me 🐈</button>);

    

 }

export default Button 


// import { useState } from "react";

// function Button() {
//   // 1. Create a state variable to hold the current text of the button
//   const [isFed, setIsFed] = useState(false);

//   // 2. Toggle the state when clicked
//   const handleClick = () => {
//     setIsFed(!isFed); 
//   };

//   // 3. Render the text conditionally based on the state
//   return (
//     <button onClick={handleClick}>
//       {isFed ? " FEED ME NOW !!! 😾" : "click me 🐈"}
//     </button>
//   );
// }

// export default Button;

//THIS CODE IS TO GET THE BUTTON BACK TO THE ORIGINAL STATE WHEN CLICKED AGAIN
