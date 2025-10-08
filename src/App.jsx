import { useState } from 'react'; //Importamos el hook useState de React
import { useEffect } from 'react'; //Importamos el hook useEffect de React
import Header from "./components/Header"; //Importamos el componente de header
import Guitar from "./components/Guitar"; //Importamos el componente de guitarra
import { db } from "./data/db";

//Los componentes siempre van en mayusculas
export default function App() {

  const [data, setData] = useState(db);
  

  return (
    <>
    <Header />

    <main className="container-xl mt-5">
      <h2 className="text-center">Nuestra Colección</h2>

      <div className="row mt-5">
        {data.map(() => (<Guitar />))} {/* Renderizamos el componente guitarra por cada elemento del array data */}
      </div>
    </main>


    <footer className="bg-dark mt-5 py-5">
      <div className="container-xl">
        <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
      </div>
    </footer>
    </>
  )
}


