import React, { useState } from 'react'
import "./AnimalShow.css";
import bird from "./svg/bird.svg";
import cat from "./svg/cat.svg";
import cow from "./svg/cow.svg";
import dog from "./svg/dog.svg";
import gator from "./svg/gator.svg";
import horse from "./svg/horse.svg";
import heart from "./svg/heart.svg"

const svgMap = {
    bird,
    cat,
    cow,
    dog,
    gator,
    horse
}

const AnimalShow = ({type}) => {

  const[click,setClick] = useState(0)

  const handleClick=()=>{
     setClick(click + 1);
}
  return (
    <div className ="animals-show" onClick={handleClick}>
    <img className ="animals" src={svgMap[type]} alt='animals' />
    <img className ="heart" src={heart} alt='heart' style={{width: 10 + 10 * click}}/>
    </div>
  )
}

export default AnimalShow