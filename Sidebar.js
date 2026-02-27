import React from "react";
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

// import Login from "../components/Login";
import Home from '../components/Home';
import Account from '../components/Account';
import Create from '../components/Create';
import Find from '../components/Find';
import Current from '../components/Current';

const Tab = createDrawerNavigator()

export default function Sidebar(){
  return(
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Home" component={Home} />
        <Tab.Screen name="Login" component={Account}/>
        <Tab.Screen name="Account" component={Account}/>
        <Tab.Screen name="Create" component={Create}/>
        <Tab.Screen name="Find" component={Find}/>
        <Tab.Screen name="Current" component={Current}/>
      </Tab.Navigator>
    </NavigationContainer>
  );
}