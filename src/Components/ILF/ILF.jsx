import './ILF.css';
import React from 'react'

export default function ILF({ onInputChange, onButtonSubmit }) {
  return (
    <div className='pa2'>
      <p className='tc f3'>
        {'This SmartBrain will Detect FACES in your Images. Try It Below Now.'}
      </p>
      <div className='center'>
        <div className='pa4 pt3 pb3 br3 shadow-5 center form'>
          <input className='f4 pa2 w-70 center ' type='text' onChange={onInputChange}/>
          <button  
            className='w-30 grow f4 link ph3 pv2 dib white bg-light-purple'
            onClick={onButtonSubmit}
          >
            Detect
          </button>
        </div>
      </div>
    </div>
  );
}
