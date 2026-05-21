import PropTypes from 'prop-types';

function OwnerGreeting(props) {

const welcomeMessage = <h2 className="welcome-message">
                        Welcome {props.username}
                        </h2>

const loginPrompt=  <h2 className="login-prompt">
                    Please Log In To Continue
                    </h2>



return (props.isLoggedIn ? welcomeMessage : loginPrompt
) 


}
OwnerGreeting.propTypes = {
    isLoggedIn: PropTypes.bool,
    username: PropTypes.string,
}

OwnerGreeting.defaultProps={
isLoggedIn: false,
username: "Guest",
}


export default OwnerGreeting

// video stopped at 8 minutes 