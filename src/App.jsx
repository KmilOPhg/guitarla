import { useDebugValue, useState } from 'react'; //Importamos el hook useState de React
import { useEffect } from 'react'; //Importamos el hook useEffect de React
import Header from "./components/Header"; //Importamos el componente de header
import Guitar from "./components/Guitar"; //Importamos el componente de guitarra
import { db } from "./data/db";

//Los componentes siempre van en mayusculas
export default function App() {

  const [data, setData] = useState(db);
  const [cart, setCart] = useState([]);

  /**
   * @param {*} item 
   * 
   * Creamos la funcion addToCart y usamos el setCart para añadir el item al carrito
   * Usamos la funcion prevCart para acceder al estado anterior del carrito
   * ya que con useState setCart va directamente asociado con cart por ende sabe
   * el estado anterior del carrito y añadimos el item al final del array
   */
  function addToCart (item) {
    //Comprobamos si el item ya existe en el carrito
    const itemExist = cart.findIndex(guitar => guitar.id === item.id);
    
    //Si el item ya existe en el carrito, no lo añadimos
    if(itemExist >= 0) {
      /**
       * Creamos una copia del carrito para no modificar el estado original
       * ya que los useStage deben ser inmutables
       */
      const updatedCart = [...cart];

      updatedCart[itemExist].quantity++;
      setCart(updatedCart);
    } else {
      item.quantity = 1; //Podemos añadir una propiedad quantity para saber la cantidad de veces que se ha añadido
      setCart([...cart, item]);
    }
  }

  return (
    <>
      <Header 
        cart={cart} //Le pasamos el carrito al header
      />

      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {/* Renderizamos el componente guitarra por cada elemento del array data */}
          {data.map((guitar) => (
            <Guitar
              //Pasamos la funcion addToCart como prop al componente guitarra
              key={guitar.id}
              guitar={guitar}
              setCart={setCart}
              addToCart={addToCart}
            />
          ))}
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


