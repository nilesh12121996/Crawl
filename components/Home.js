import React, { Component } from "react";
import {GoogleMapReact,Map, InfoWindow, Marker,LocationPin, GoogleApiWrapper} from 'google-maps-react';
import cricon from "./crawl icon.jpg";
import { Alert } from "react-native";
import Gmap  from "./Gmap";
import Fab from "./Fab";
export class Home extends Component{
    
    // static defaultProps = {
    // lib : ['places'],
    // twolocs: false,
    // // AIzaSyCwHYQvfLQgIyt4JwCoQ58aVxrsnKHmrKo --kelly
    // // AIzaSyCRSYP8e10y-0rMX6IYWRZKV6nSHrkfD1s  --Nilesh
    // googleMapsApiKey : "AIzaSyCwHYQvfLQgIyt4JwCoQ58aVxrsnKHmrKo",
    // mapContStyle : {
    //     width: '100vw',
    //     heigth: '100vh'
    // },

    // centr : {
    //     lat : 40.7488,
    //     lng : -73.9854,
    // },
    // places : {
    //     location : [],
    //     name: [],
    //     photos: [],
    //     rating: [],
    //     totrating: []
    // },
    // i : 0
    // };

    // createMarker = (map) => {
    //     alert('crmar');
    //     var infowindow = new google.maps.InfoWindow();
    //     for (var i = 0; i < this.props.places.location.length; i++) {
    //         // init markers
    //         var marker = new google.maps.Marker({
    //             position: this.props.places.location[i],
    //             map: map,
    //             title: this.props.places.name[i],
    //             icon: {url: cricon, scaledSize:  new this.props.google.maps.Size(25,35), icon_background_color: "#FF9E67", icon_mask_base_uri:"https://maps.gstatic.com/mapfiles/place_api/icons/v2/bar_pinlet"}
    //         });
    //         // process multiple info windows
    //         var marker_containt = '<img src='+this.props.places.photos[i]+' width="200px" height="100px"/><p>Name: '+this.props.places.name[i]+'</p><p>Rating: '+this.props.places.rating[i]+'</p><p>Total Users Rating: '+this.props.places.totrating[i]+'</p><button onclick="myFunction()">Add to your Crawl</button>';
    //         this.abc(marker, infowindow, marker_containt, map);
    //         // (function (marker, i) {
    //         //     // add click event
    //         //     google.maps.event.addListener(marker, 'click', function(){
    //         //         infowindow.setContent(marker_containt);
    //         //         infowindow.open(map, marker);
    //         //     });
    //         // })(marker, i);
    //     }
    // }
    
    // abc = (marker, infowindow, marker_containt, map) =>{
    //         // add click event
    //         google.maps.event.addListener(marker, 'click', function(){
    //             infowindow.setContent(marker_containt);
    //             infowindow.open(map, marker);
    //         });
    // }
    
    // onMapReady = (mapProps, map) => {
    //     alert('map ready');
    //     var request = {
    //         location: {lat: 40.74881, lng: -73.98542},
    //         radius: '1000',
    //         type: ['bar']
    //       };

    //     var service = new google.maps.places.PlacesService(map);
    //     service.nearbySearch(request, (results, status)=>
    //     {
    //         if (status === google.maps.places.PlacesServiceStatus.OK) {
    //             // alert(results[0].photos[0].getUrl({maxWidth: 500, maxHeight: 500}))
    //             for (var i = 0; i < results.length; i++) {
    //                 this.props.places.location.push(results[i].geometry.location);
    //                 this.props.places.name.push(results[i].name);
    //                 this.props.places.photos.push(results[i].photos[0].getUrl({ maxWidth: 500, maxHeight: 500 }));
    //                 this.props.places.rating.push(results[i].rating);
    //                 this.props.places.totrating.push(results[i].user_ratings_total);
    //             }
    //             this.createMarker(map);
    //         }
    //         else
    //         {alert("not inside");}
    //       });
    //     }

    render(){
        alert(JSON.stringify(this.props.route.params));
        return (
        // <div>
        // <Map
        //   className="map"
        //   initialCenter={this.props.centr}
        //   google={this.props.google}
        //   zoom={15}
        //   onReady={this.onMapReady}
        //   style={{ height: "100%", position: "relative", width: "100%" }}>
        // <Marker/>
        // </Map>
        // </div>
        <>
            <Gmap/>
            <Fab/>
        </>
    );
    }

}
export default Home;
// export default GoogleApiWrapper(
//     (props) => ({
//       apiKey: 'AIzaSyCwHYQvfLQgIyt4JwCoQ58aVxrsnKHmrKo',
//       libraries: ['places'],
//       language: 'Hindi'
//     }
//   ))(Home)
