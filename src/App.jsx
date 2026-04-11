import React, { Component } from 'react';
import ParticlesBg from 'particles-bg';
import Signin from './Components/Signin/Signin.jsx';
import Register from './Components/Register/Register.jsx';
import Navigation from './Components/Navigation/Navigation.jsx';
import Logo from './Components/Logo/Logo.jsx';
import Rank from './Components/Rank/Rank.jsx';
import ILF from './Components/ILF/ILF.jsx';
import FaceRecognition from './Components/FaceRecognition/FaceRecognition.jsx';
import { predictFaces } from './Clarifai';
import './App.css';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

class App extends Component {
  constructor() {
    super();
    this.state = {
      input: '',
      imageURL: '',
      box: {},
      route: 'signin',
      isSignedIn: false,
      user: {
        id: '',
        name: '',
        email: '',
        joined: '',
        entries: '',
      }
    };
  }

  loadUser = (data) => {
    this.setState({
      user: {
        id: data.id,
        name: data.name,
        email: data.email,
        joined: data.joined,
        entries: data.entries,
      }
    });
  };

  calculateFaceLocation = (data) => {
    const clarifaiFace =
      data.outputs[0].data.regions[0].region_info.bounding_box;

    const image = document.getElementById('inputimage');
    const width = Number(image.width);
    const height = Number(image.height);

    return {
      leftCol: clarifaiFace.left_col * width,
      topRow: clarifaiFace.top_row * height,
      rightCol: width - clarifaiFace.right_col * width,
      bottomRow: height - clarifaiFace.bottom_row * height,
    };
  };

  displayFaceBox = (box) => {
    this.setState({ box });
  };

  onInputChange = (event) => {
    this.setState({ input: event.target.value });
  };

  onButtonSubmit = () => {
    this.setState({ imageURL: this.state.input });

    predictFaces(this.state.input)
      .then((response) => {
        if (!response?.outputs?.[0]?.data?.regions?.[0]) return;

        const box = this.calculateFaceLocation(response);
        this.displayFaceBox(box);

        return fetch(`${BACKEND_URL}/image`, {
          method: 'put',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: this.state.user.id
          })
        });
      })
      .then(res => res?.json())
      .then(count => {
        if (count !== undefined) {
          this.setState(
            Object.assign(this.state.user, { entries: count })
          );
        }
      })
      .catch(err => console.log(err));
  };

  onRouteChange = (route) => {
    if (route === 'signout') {
      this.setState({ isSignedIn: false, route: 'signin' });
    } else if (route === 'home') {
      this.setState({ isSignedIn: true });
    }

    this.setState({ route: route });
  };

  render() {
    const { isSignedIn, imageURL, route, box } = this.state;

    return (
      <>
        <ParticlesBg color="#FFFFFF" num={200} type="cobweb" bg={true} />

        <Navigation
          isSignedIn={isSignedIn}
          onRouteChange={this.onRouteChange}
        />

        {route === 'home' ? (
          <div>
            <Logo />

            <Rank
              name={this.state.user.name}
              entries={this.state.user.entries}
            />

            <ILF
              onInputChange={this.onInputChange}
              onButtonSubmit={this.onButtonSubmit}
            />

            <FaceRecognition
              imageURL={imageURL}
              box={box}
            />
          </div>
        ) : route === 'signin' ? (
          <Signin
            loadUser={this.loadUser}
            onRouteChange={this.onRouteChange}
          />
        ) : (
          <Register
            loadUser={this.loadUser}
            onRouteChange={this.onRouteChange}
          />
        )}
      </>
    );
  }
}

export default App;