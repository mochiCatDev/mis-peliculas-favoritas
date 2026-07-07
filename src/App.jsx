import { useState } from 'react'
import './App.css'

function Pelicula({titulo}) {
  const [esFavorita, setEsFavorita] = useState(false);
  return(
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid #ccc',
        margin: '10px',
        padding: '10px',
        cursor: 'pointer'
      }}
      onClick={() => { setEsFavorita(!esFavorita);}}>
      <h2>{titulo} {esFavorita ? '⭐' : ''}</h2>
    </div>
  )
}

function App() {
  const [listaPeliculas] = useState(['Un Lugar en Silencio', 'La Matrix', 'Interstellar', 'Guerra Mundial Z']);

  return(
    <>
      <h1>Mis Películas Favoritas</h1>
      
      {listaPeliculas.map((element, index) => ( 
        <Pelicula key={index} titulo={element}/> 
      ))}
    </>
  )
}

export default App
