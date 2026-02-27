import React, { Component } from "react";
import { Map, InfoWindow, Marker, GoogleApiWrapper } from "google-maps-react";
//import "./style.css";
//import "./config";
export class Current extends Component {

  onMapReady = (mapProps, map) => {
    let places = [
        {lat: 40.760036039510524, lng: -73.98672980317677},
        {lat: 40.76034484819078, lng: -73.9889614011482},
        {lat: 40.760978714178115, lng: -73.99024886151376},
        {lat: 40.76096246127958, lng: -73.99104279540586},
        {lat: 40.76016606439249, lng: -73.99175089856209},
        {lat: 40.75899583123405, lng: -73.98896140110338}];
    let waypoints = [];

    const directionsService = new google.maps.DirectionsService();
    const directionsDisplay = new google.maps.DirectionsRenderer();
    directionsDisplay.setMap(map);

    let start = { lat: places[0].lat, lng: places[0].lng };
    let end = {
      lat: places[places.length - 1].lat,
      lng: places[places.length - 1].lng,
    };
    
    for (let i = 1; i < places.length - 1; i++) {
      waypoints.push({
        location: { lat: places[i].lat, lng: places[i].lng },
        stopover: true,
      });
    }
    
    let request = {
      origin: start,
      waypoints: waypoints,
      destination: end,
      travelMode: "WALKING",
    };

    directionsService.route(request, function (result, status) {
      if (status == "OK") {
        directionsDisplay.setDirections(result);
      }
    });

    let card = document.getElementById("pac-card");
    let input = document.getElementById("pac-input");
    map.controls[google.maps.ControlPosition.TOP_RIGHT].push(card);
    let autocomplete = new google.maps.places.Autocomplete(input);

    autocomplete.bindTo("bounds", map);

    autocomplete.setFields(["address_components", "geometry", "icon", "name"]);

    autocomplete.addListener("place_changed", function () {
      console.log(waypoints);
      let place = autocomplete.getPlace();
      if (!place.geometry) {
        window.alert("No details available for input: '" + place.name + "'");
        return;
      }
      
      waypoints.push({
        location: {
          lat: places[places.length - 1].lat,
          lng: places[places.length - 1].lng,
        },
        stopover: true,
      });

      places.push({
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng(),
      });

      end = place.geometry.location;
      
      request = {
        origin: start,
        waypoints: waypoints,
        destination: end,
        travelMode: "WALKING",
      };

      directionsService.route(request, function (result, status) {
        if (status == "OK") {
          directionsDisplay.setDirections(result);
        }
      });
    });
  };


  render() {

    return (
      <div>
        <Map
          className="map"
          initialCenter={{ lat: 14.6091, lng: 121.0223 }}
          google={this.props.google}
          onClick={this.onMapClicked}
          onReady={this.onMapReady}
          style={{ height: "100%", position: "relative", width: "100%" }}
          zoom={8}
        ></Map>
        <div className="pac-card" id="pac-card">
          <div>
            <div id="title">Add new point</div>

            <div id="pac-container">
              <input
                id="pac-input"
                type="text"
                placeholder="Enter a location"
              />
            </div>
          </div>
        </div>
        <div style={{ width: 500, height: 500 }} id={this.props.id} />
        <div id="infowindow-content">
          <img src="" width="16" height="16" id="place-icon" />
          <span id="place-name" className="title"></span>
          <br />
          <span id="place-address"></span>
          <br />
          <span id="place-coord"></span>
        </div>
      </div>
    );
  }
}
export default GoogleApiWrapper({
  apiKey: "APIKEY",
  version: "3.40",
})(Current);

// import React, {Component} from 'react';
// import {Map, InfoWindow, Marker, GoogleApiWrapper, Polyline, DirectionsRenderer,withGoogleMap} from "google-maps-react";
// import './Current.css'


// // const directionsService = new google.maps.DirectionsService();

// // const origin = { lat: 40.756795, lng: -73.954298 };
// // const destination = { lat: 41.756795, lng: -78.954298 };

// // directionsService.route(
// //   {
// //     origin: origin,
// //     destination: destination,
// //     travelMode: google.maps.TravelMode.DRIVING
// //   },
// //   (result, status) => {
// //     if (status === google.maps.DirectionsStatus.OK) {
// //       this.setState({
// //         directions: result
// //       });
// //     } else {
// //       console.error(`error fetching directions ${result}`);
// //     }
// //   }
// // );

// export class Current extends React.Component{
//   state = {
//     directions: null
//   };

//   componentDidMount() {
//     const directionsService = new google.maps.DirectionsService();
//     const directionsDisplay = new google.maps.DirectionsRenderer();

//     const origin = { lat: 40.760036039510524, lng: -73.98672980317677};
//     const destination = { lat: 40.76034484819078, lng: -73.9889614011482};
//     directionsDisplay.setMap(map);

//     directionsService.route(
//       {
//         origin: origin,
//         destination: destination,
//         travelMode: google.maps.TravelMode.DRIVING
//       },
//       (result, status) => {
//         if (status === google.maps.DirectionsStatus.OK) {
//           this.setState({
//             directions: result
//           });
//         } else {
//           console.error(`error fetching directions ${result}`);
//         }
//       }
//     );
//   }
//   onMarkerClick = (props, marker, e) =>
//     this.setState({
//       selectedPlace: props,
//       activeMarker: marker,
//       showingInfoWindow: true
//     });
  
//   state = {
//     directions: null
//   };
  
//   render() {
    
//     return (
//       <div>
//         <Map 
//             google={this.props.google}
//             initialCenter={{
//             lat: 40.7580,
//             lng: -73.9855
//             }}
//             style={{width: '100%', height: '300px', position: 'relative'}}
//             className={'map'}
//             zoom={15}
//             >
//          {/* <Polyline
//             path={CrawLrCoord}
//             strokeColor="#0000FF"
//             strokeOpacity={0.8}
//             strokeWeight={6} /> */}
//         {/* <DirectionsRenderer
//           directions={this.state.directions}
//         /> */}
//         <Marker onClick={this.onMarkerClick}
//             title={'The marker`s title will appear as a tooltip.'}
//             name={'The Rum House'}
//             position={{lat: 40.760036039510524, lng: -73.98672980317677}} />

//         <Marker onClick={this.onMarkerClick}
//             name={'Bar Centrale'}
//             position={{lat: 40.76034484819078, lng: -73.9889614011482}} />

//         <Marker onClick={this.onMarkerClick}
//             name={'The House of Brews'}
//             position={{lat: 40.760978714178115, lng: -73.99024886151376}} />

//         <Marker onClick={this.onMarkerClick}
//             name={'Mercury Bar West'}
//             position={{lat: 40.76096246127958, lng: -73.99104279540586}} />

//         <Marker onClick={this.onMarkerClick}
//             name={'Rudy\'s Bar and Grill'}
//             position={{lat: 40.76016606439249, lng: -73.99175089856209}} />

//         <Marker onClick={this.onMarkerClick}
//             name={'Smith\'s Bar'}
//             position={{lat: 40.75899583123405, lng: -73.98896140110338}} />

//         </Map>
//         <div id="stops">
//             <h1>Stop Info</h1>
//             <dl>
//                 <dt><h3>The Rum House</h3></dt>
//                 <dd><p>This swanky, candlelit, wood-paneled piano bar draws the well-heeled for classic cocktails.</p></dd>
//                 <dd><p>Address: 228 W 47th St, New York, NY 10036</p></dd>
//                 <dd><p>Phone: <a href="tel:646-490-6924">(646) 490-6924</a></p></dd>
//                 <dd><a href="http://www.therumhousenyc.com/">Website</a></dd>

//                 <dt><h3>Bar Centrale</h3></dt>
//                 <dd><p>Exclusive bar/lounge in a converted apartment that often plays host to Broadway stars post-show.</p></dd>
//                 <dd><p>Address: 324 W 46th St, New York, NY 10036</p></dd>
//                 <dd><p>Phone: <a href="tel:212-581-3130">(212) 581-3130</a></p></dd>
//                 <dd><a href="http://www.barcentrale.nyc/">Website</a></dd>

//                 <dt><h3>The House of Brews</h3></dt>
//                 <dd><p>Address: 363 W 46th St, New York, NY 10036</p></dd>
//                 <dd><p>Phone: <a href="tel:212-245-0551">(212) 245-0551</a></p></dd>
//                 <dd><a href="http://www.houseofbrewsny.com/">Website</a></dd>

//                 <dt><h3>Mercury Bar West</h3></dt>
//                 <dd><p>College-type sports bar with TVs to watch the game, beers on tap & extensive pub food options.</p></dd>
//                 <dd><p>Address: 659 9th Ave, New York, NY 10036</p></dd>
//                 <dd><p>Phone: <a href="tel:212-262-7755">(212) 262-7755</a></p></dd>
//                 <dd><a href="http://www.mercurybarnyc.com/">Website</a></dd>

//                 <dt><h3>Rudy's Bar and Grill</h3></dt>
//                 <dd><p>A neighborhood staple since 1933, this tavern is known for its no-frills atmosphere & free hot dogs.</p></dd>
//                 <dd><p>Address: 627 9th Ave, Manhattan, NY 10036</p></dd>
//                 <dd><p>Phone: <a href="tel:646-707-0890">(646) 707-0890</a></p></dd>
//                 <dd><a href="http://www.rudysbarnyc.com/">Website</a></dd>

//                 <dt><h3>Smith's Bar</h3></dt>
//                 <dd><p>Live music & craft beers update this vintage neighborhood bar & grill near Times Square.</p></dd>
//                 <dd><p>Address: 701 8th Ave, New York, NY 10036</p></dd>
//                 <dd><p>Phone: <a href="tel:212-247-2161">(212) 247-2161</a></p></dd>
//             </dl>
//         </div>
//       </div>
//     );
//   }
// }
// const CrawLrCoord = [
//   {lat: 40.760036039510524, lng: -73.98672980317677},
//   {lat: 40.76034484819078, lng: -73.9889614011482},
//   {lat: 40.760978714178115, lng: -73.99024886151376},
//   {lat: 40.76096246127958, lng: -73.99104279540586},
//   {lat: 40.76016606439249, lng: -73.99175089856209},
//   {lat: 40.75899583123405, lng: -73.98896140110338}
// ];


// export default GoogleApiWrapper({
//   apiKey: 'APIKEY'
// })(Current)