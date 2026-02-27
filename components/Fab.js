import React from 'react';
import {  StyleSheet, View, Image,Text, TouchableOpacity, Platform } from 'react-native';
import { FAB, Portal, Provider } from 'react-native-paper';
import * as Linking from 'expo-linking';

function Call_Uber() {
  // if (Platform.OS == 'ios'){ 
  //   console.log('do stuff ios!');
  // }
  // else if (Platform.OS == 'android'){
  //   console.log('do stuff on android!');
  // }
  // else {
  //   console.log('do stuff!');
  // }
  Linking.openURL('https://m.uber.com/ul/?action=setPickup&pickup[latitude]=37.775818&pickup[longitude]=-122.418028&pickup[nickname]=UberHQ&pickup[formatted_address]=1455%20Market%20St%2C%20San%20Francisco%2C%20CA%2094103&dropoff[latitude]=37.802374&dropoff[longitude]=-122.405818&dropoff[nickname]=Coit%20Tower&dropoff[formatted_address]=1%20Telegraph%20Hill%20Blvd%2C%20San%20Francisco%2C%20CA%2094133&product_id=a1111c8c-c720-46c3-8534-2fcdd730040d');
    // ?action=setPickup  for pickup location usually set to current location
    // exmple
    /* https://m.uber.com/ul/?client_id=<CLIENT_ID>&
        action=setPickup&
        pickup[latitude]=37.775818&
        pickup[longitude]=-122.418028&
        pickup[nickname]=UberHQ&
        pickup[formatted_address]=1455%20Market%20St%2C%20San%20Francisco%2C%20CA%2094103&
        dropoff[latitude]=37.802374&
        dropoff[longitude]=-122.405818&
        dropoff[nickname]=Coit%20Tower&
        dropoff[formatted_address]=1%20Telegraph%20Hill%20Blvd%2C%20San%20Francisco%2C%20CA%2094133&
        product_id=a1111c8c-c720-46c3-8534-2fcdd730040d
    */
}
// For Lyft
function Call_Lyft(){
    Linking.openURL('https://lyft.com/ride?id=lyft&pickup[latitude]=37.764728&pickup[longitude]=-122.422999&partner=YOUR_CLIENT_ID&destination[latitude]=37.7763592&destination[longitude]=-122.4242038');
}
//require('dotenv').config();
export default function Fab(){
  const [state, setState] = React.useState({ open: false });

  const onStateChange = ({ open }) => setState({ open });
  const { open } = state;
  return (
    <>
      <Provider>
        <Portal>
          <FAB.Group
            fabStyle={{ borderRadius:10, overflow:'hidden', justifyContent:'center', backgroundColor:'#DC143C'}}
            
            open={open}
            icon={open ? require('../assets/favicon.png') : require('../assets/favicon.png')}
            actions={[
              {
                icon: () => <Image
                    source={require('../assets/lyft_B.png')}
                    style={{ width: 25, height: 25, overflow: 'hidden', borderColor:'#535353', borderWidth:1, borderRadius:3 }} 
                    />,
                color:'#DC143C',
                style: {borderRadius:10, overflow:'hidden', backgroundColor:'#000000'},
                onPress: () => Call_Lyft(),
              },
              {
                icon: () => <Image
                  source={require('../assets/PNG/uber_rides_api_icon_2x_50px.png')}
                  style={{ width: 25, height: 25 , overflow: 'hidden' }} />,
                style: {borderRadius:10, overflow:'hidden', backgroundColor:'#000000'},
                onPress: () => Call_Uber(),
              },
            ]}
            onStateChange={onStateChange}
            onPress={() => {
              if (open) {
                // do something if the speed dial is open
              }
            } } />
        </Portal>
      </Provider>
      {/* <View>
        <Text>Hello!</Text>
        <Image source={require("../assets/logo.png")} 
              //fadeDuration={0} 
               style={{ width: 100, height: 100, borderRadius: 0, overflow: 'hidden' }}
        />
        <Image
            source={require("../assets/PNG/uber_rides_api_icon_2x_78px.png")}
            //fadeDuration={0}
            style={{ width: 100, height: 100, borderRadius: 0, overflow: 'hidden' }}
         />
         <TouchableOpacity onPress={() => Call_Uber()}>
                <Image
                 source={require("../assets/logo.png")}
                 fadeDuration={0}
                 style={{ width: 50, height: 50, borderRadius: 0, overflow: 'hidden' }} />
          </TouchableOpacity>
      </View> */}
    </>    
    // <View style={styles.container}>
    //     <TouchableOpacity onPress={() => Call_Uber()}>
    //       <Image
    //         source={require("../assets/PNG/uber_rides_api_icon_2x_78px.png")}
    //         fadeDuration={0}
    //         style={{ width: 50, height: 50, borderRadius: 0, overflow: 'hidden' }} />
    //     </TouchableOpacity>
    //   </View>
  );
}