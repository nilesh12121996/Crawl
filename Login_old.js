import React from 'react';
import { Button,  } from 'react-native';
import { StyleSheet, Text, View, Image,Dimensions } from 'react-native';
import * as Google from 'expo-google-app-auth';
import react from 'react';
import * as Facebook from 'expo-facebook';


// import {
//   GoogleSignin,
//   GoogleSigninButton,
//   statusCodes,
//   } from 'react-native-google-signin';
//   const [loggedIn, setloggedIn] = useState(false);
//   const [userInfo, setuserInfo] = useState([]);
export default class Login extends react.Component{
  constructor(props) {
    super(props)
    this.state = {
      signedIn: false,
      Api:"",
      name: "",
      photoUrl: "",
      elements: []
    }
  }
  render(){
    return(
        <View style={styles.container}>
          {this.renderElement()}
        </View>
    )
  }
  renderElement()
  {
  if(this.state.signedIn)
   return <LoggedInPage name={this.state.name} photoUrl={this.state.photoUrl} Api={this.state.Api} />
  else
    return <LoginPage GoogllesignIn={this.GoogllesignIn} facebooksignIn={this.facebooksignIn}/>
  }

  GoogllesignIn = async () =>{ 
  try {
      const result = await Google.logInAsync({
      androidClientId: `679229711285-qpsig6kpu136eukkhnn4c4ns0up8jqdh.apps.googleusercontent.com`,
      iosClientId: `679229711285-oh614b8b7184itg5qe9dvhlqg555l0pu.apps.googleusercontent.com`,
      scopes: ['profile', 'email'],
    });
    if (result.type === 'success') {
      console.log("Google: ",result);
      //const cur = new App({signedIn: true, name: result.user.name, photourl: result.user.photoUrl});
      this.setState({signedIn: true,Api: "Google", name: result.user.name, photoUrl: result.user.photoUrl})
    } else {
      console.log("Cancellled out sign in")
    }
    Api = "Google";
  } catch (e) {
     console.log("Error"+e)
  }
  console.log("leaving signin")
}


facebooksignIn = async () =>{
  try {
    await Facebook.initializeAsync({
      appId: '250606997113297',
    });
    const {
      type,
      token,
      expirationDate,
      permissions,
      declinedPermissions,
    } = await Facebook.logInWithReadPermissionsAsync({
      permissions: ['public_profile'],
    });
    if (type == 'success') {
      // Get the user's name using Facebook's Graph API
      console.log(" Inside Facebook Success:");
      const result1 = await (await fetch(`https://graph.facebook.com/me?access_token=${token}`)).json();
      const result = await (await fetch(`https://graph.facebook.com/${result1.id}?fields=id,name,email,picture&access_token=${token}`)).json();
      this.setState({signedIn: true, Api: "facebook", name: result1.name, photoUrl:result.picture.data.url})
    } else {
      // type == 'cancel'
      console.log(" Inside Facebook Cancel:");
      Api = "Meta";
    }
  } catch ({ message }) {
    alert(`Facebook Login Error: ${message}`);
  }
}
}


const LoginPage = props => {
  console.log("inside loginPage");
    return(
      <View style={styles.container}>
        <Text>Crawl App</Text>
        <Button title="Sign in with Google" onPress={ () => props.GoogllesignIn()}/>
        <Button title="Sign in with Meta" onPress={ () => props.facebooksignIn()}/>
      </View> 
    )
  }


  const LoggedInPage = props => { 
    console.log("inside loggedinPage");
      return(
        <View style={styles.container}>
          <Text style={styles.header}>Welcome: {props.name}</Text>
          <Text style={styles.header}>{props.Api} profile</Text>
          <Image style={styles.image} source={{uri : props.photoUrl}}/>
        </View>
      )
    }

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    fontSize: 25
  },
  image: {
    marginTop: 15,
    width: 150,
    height: 150,
    borderColor: "rgba(0,0,0,0.2)",
    borderWidth: 3,
    borderRadius: 150
  },
  map: {
    width: Dimensions.get('window').width,
    height: '50%',
  },
});
