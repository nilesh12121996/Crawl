import React, { useState } from 'react';
import PropTypes from 'prop-types';
import './Login.css';
import './App.css';
import { GoogleLogin } from 'react-google-login';
import FacebookLogin from 'react-facebook-login';
import refreshTokenSetup from './refreshToken.js';
import logo from './Crawl1 Logo.png';
import Logout from './Logout';

// require('dotenv').config();

const client_id = '679229711285-enddtanspl78dko05cihiklu0p09uio3.apps.googleusercontent.com'; // eslint-disable-line camelcase

export function check_login(check) { // eslint-disable-line camelcase
  if (check) {
    document.getElementById('signin').style.display = 'none';
    document.getElementById('logout').style.display = 'block';
    document.getElementById('navbar').style.display = 'block';
  }
}

export function Login(props) {
  const { setUser } = props;
  const [usernames, setusernames] = useState([]); // eslint-disable-line no-unused-vars
  const [emails, setemails] = useState([]); // eslint-disable-line no-unused-vars
  const [imgUrl, setUrl] = useState(null); // eslint-disable-line no-unused-vars
  const [flogin, setLogin] = useState(false);
  const [fdata, setData] = useState({});
  const [fpicture, setPicture] = useState('');

  function onLogin(res) {
    alert(`Successful Login. \n`+JSON.stringify(res));
    console.log(res)
    const username = `${res.profileObj.name}`;
    setusernames((prevusernames) => [...prevusernames, username]);
    const email = `${res.profileObj.email}`;
    setemails((prevemails) => [...prevemails, email]);
    imageUrl = res.profileObj.imageUrl;
    console.log(usernames, emails);
    // socket.emit('login', { username }, { email });
  }

  const responseFacebook = (response) => {
    alert(`Successful Login. \n`+JSON.stringify(response.name));
    setData(response);
    setPicture(response.picture.data.url);
    if (response.accessToken) {
      setLogin(true);
    } else {
      setLogin(false);
    }
  }

  const onSuccess = (res) => {
    alert(`Successful Login. \n`+res.profileObj.name); // eslint-disable-line no-alert

    document.getElementById('login').style.display = 'none';
    document.getElementById('logout').style.display = 'block';
    document.getElementById('navbar').style.display = 'block';
    refreshTokenSetup(res);
    onLogin(res);
    setUser(() => res.profileObj.name);
    // console.log(history);
    // document.location.href = '/search';
  };

  const onFailure = (res) => { // eslint-disable-line no-unused-vars
    // console.log('Login failed: res:', res);
    console.log("Got error");
    alert('Failed to login.'+JSON.stringify(res)); // eslint-disable-line no-alert
  };

  return (
    <div className="heading">
      <img id="logo" src={logo} alt="App logo" />
        <div id="login">
            <GoogleLogin
              id="login"
              clientId={client_id} // eslint-disable-line camelcase
              buttonText="Login with Google"
              onSuccess={onSuccess}
              onFailure={onFailure}
              cookiePolicy="single_host_origin"
              style={{ marginTop: '100px' }}
              isSignedIn
            />
          </div>
          <div id="logout">
            <Logout />
          </div>
      <div id="flogin">
          <FacebookLogin
            appId="1236647160175664"
            autoLoad={true}
            fields="name,email,picture"
            scope="public_profile,user_friends"
            callback={responseFacebook}
            icon="fa-facebook" />
      </div>
      </div>
  );

  const LoggedInPage = () => { 
    console.log("inside loggedinPage");
      return(
        <div id="loggedin">
          <label>{username}</label>
          <label>{email}</label>
        </div>
      )
    }
}

Login.propTypes = {
  //socket: PropTypes.instanceOf(Object).isRequired,
  setUser: PropTypes.func.isRequired,
};



export default Login;
