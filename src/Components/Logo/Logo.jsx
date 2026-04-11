import Tilt from 'react-parallax-tilt';
import LImg from './Logo.png'; 
import './Logo.css';

export default function Logo() {
  return (
    <Tilt
      className="tilt-root"
      tiltMaxAngleX={35}
      tiltMaxAngleY={35}
      perspective={1000}
      scale={1.1}
      transitionSpeed={1000}
    >
      <div className="tilt-content">
        <img src={LImg}/>
      </div>
    </Tilt>
  );
}
