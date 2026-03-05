import { useState } from 'react'
import AnimalShow from './AnimalShow';
import "./App.css";

function getRandomAnimals(){
  const animals = ["bird","cat", "cow", "dog", "gator","horse"] 
  return animals[Math.floor(Math.random()*animals.length)]
}

function App() {
  const [animals, setAnimals] = useState([]);
   
 function handleClick(){
  setAnimals([...animals,getRandomAnimals()])
 } 

 const renderedAnimals = animals.map((animal,index)=>{
  return <AnimalShow type={animal} key={index}/>
 })

  return (
    <div className='content'>
       <button onClick={handleClick}>Add Animals</button>
       <div className='animals-list'> {renderedAnimals}</div>
    </div>
      
  )
}

export default App
