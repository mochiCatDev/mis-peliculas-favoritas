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
  const [listaPeliculas, setListaPeliculas] = useState(['Un Lugar en Silencio', 'La Matrix', 'Interstellar', 'Guerra Mundial Z']);
  const [nuevaPelicula, setNuevaPelicula] = useState('');

  const agregarPelicula = (e) => {
    e.preventDefault();
    if (nuevaPelicula.trim() !== '') {
      setListaPeliculas([...listaPeliculas, nuevaPelicula]);
      setNuevaPelicula('');
    }
  };

  return(
    <>
      <h1>Mis Películas Favoritas</h1>
      
      <form onSubmit={agregarPelicula} style={{ margin: '20px' }}>
        <input 
          type="text" 
          value={nuevaPelicula}
          onChange={(e) => setNuevaPelicula(e.target.value)}
          placeholder="Nombre de la película"
        />
        <button type="submit">Agregar</button>
      </form>

      {listaPeliculas.map((element, index) => ( 
        <Pelicula key={index} titulo={element}/> 
      ))}
    </>
  )
}

export default App
