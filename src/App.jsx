import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CounterButton from './componnent/CounterButton'
import LikeButton from './componnent/LikeButton';
import ShowHideText from './componnent/ShowHideText';
import PasswordToggle from './componnent/PasswordToggle';
import { ListManager } from './componnent/ListManager';


function App() {
  return(
<>
<CounterButton></CounterButton>
<br />
<LikeButton></LikeButton>
<br />
<ShowHideText></ShowHideText>
<br />
<PasswordToggle></PasswordToggle>
<br />
<ListManager></ListManager>
</>
  )
}

export default App
