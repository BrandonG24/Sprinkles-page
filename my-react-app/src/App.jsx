import Header from "./Header";
import Footer from "./Footer"
import Food from "./Food";
import Card from "./Card";
import Sprinkles from "./Sprinkles";
import OwnerGreeting from "./OwnerGreeting";
import Button from "./Button";


function App() {
 return (
    <> <OwnerGreeting isLoggedIn={true} username="Guerrero Family"/>
  <Header/>
  <Sprinkles name="Sprinkles " age={1} isHungry={true}/>
  <div className="action-row">
        <Card />
        <Button />
      </div>
  <Food/>
  <Footer/>
    </>
 );
   
}  

export default App


// The empty tags on line 7 & 11 are called React Fragments. They allow you to group multiple elements without adding extra nodes to the DOM.

