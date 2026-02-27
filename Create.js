import React, { Component } from "react";
import './Create.css';
import Current from "./Current";
import Home from "./Home";
;

export class Create extends Component{
    constructor() {
        super();
        this.state = this.initialState();
        this.handlePlaceSelect = this.handlePlaceSelect.bind(this);
    }
    initialState() {
        return {
          value: '',
          stlocation: '',
          endlocation: ''
        }
      }

    componentDidMount() {
        this.autocomplete = new google.maps.places.Autocomplete(document.getElementById('stloc'), {});
    
        this.autocomplete.addListener("place_changed", this.handlePlaceSelect);

        this.autocomplete2 = new google.maps.places.Autocomplete(document.getElementById('edloc'), {});
        this.autocomplete2.addListener("place_changed", this.handlePlaceSelect);
        document.getElementById('submit').addEventListener("click",this.processdata);
      }
    handlePlaceSelect(){
        let addressObject;
        if (this.autocomplete2.getPlace() === undefined)
          {
            addressObject = this.autocomplete.getPlace();
           this.setState({stlocation: addressObject.geometry.location});}
        else(this.autocomplete2.getPlace() != 'undefined')
          {
            addressObject = this.autocomplete2.getPlace();
            this.setState({endlocation: addressObject.geometry.location});}    
    }

    processdata = () =>{
        const { navigate } = this.props.navigation;
        navigate('Home', {stlocation: this.state.stlocation, endlocation: this.state.endlocation});
      }

    render(){

    return(
        <div class="frmcnt">
            <form id="myform" >
            <label for="heading"><h2>Create Crawl</h2> </label><br/>
            <label for="title">Title: </label><br/>
            <input type="text" id="title" size='50' name="title"/><br/><br/>
            <label for="stloc">Start Location: </label><br/> 
            <input type="text" id="stloc" size='50' name="stloc" /><br/><br/>
            <label for="edloc">End Location: </label><br/> 
            <input type="text" id="edloc" size='50' name="edloc" /><br/><br/>
            <input type="radio" id="public" name="fav_language" value="PUBLIC"/>
            <label >PUBLIC</label><br/>
            <input type="radio" id="private" name="fav_language" value="PRIVATE"/>
            <label >PRIVATE</label><br/><br/>
            <button  id="submit" type="button">Create </button><br/>
            </form>
        </div>
    );
    }
}

export default Create;

