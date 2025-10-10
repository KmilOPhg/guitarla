import { useDebugValue, useState } from 'react'; //Importamos el hook useState de React
import { useEffect } from 'react'; //Importamos el hook useEffect de React
import Header from "./components/Header"; //Importamos el componente de header
import Guitar from "./components/Guitar"; //Importamos el componente de guitarra
import { db } from "./data/db";
import Swal from 'sweetalert2';

//Los componentes siempre van en mayusculas
export default function App() {

  //Mirar si localStorage tiene algo para recuperarlo si no, entonces esta vacio
  const initialCart = () => {
    //Obtenemos el localStorage del carrito
    const localStorageCart = localStorage.getItem('cart')
    
    /**
     * Si hay algo en el localStorage entonces seteas al state ese localStorage
     * Si no hay nada en el localStorage entonces seteas al state un array vacio
     * Convertimos el localStorage en un arreglo con JSON.parse porque 
     * localStorage solo guarda strings y necesitamos un arreglo
     */
    return localStorageCart ? JSON.parse(localStorageCart) : [];
  }

  //Creamos el useState para guardar los datos de la db en el state data
  const [data, setData] = useState(db);

  //Creamos el useState para guardar el carrito en el state cart
  /**
   * Cart seria el arreglo que guarda los items del carrito
   * setCart seria la funcion que actualiza el estado del carrito
   */
  const [cart, setCart] = useState(initialCart);

  //Creamos el useEffect para guardar el carrito en el localStorage
  useEffect(() => {
    //Guardamos el carrito en el localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]) //Lo que esta en los corchetes es el state que cambia
  // Cada que este state cambie ejecuta el effect

  const MIN_QUANTITY = 1;
  const MAX_QUANTITY = 20;

  //Creamos la funcion limite para limitar la cantidad de un item en el carrito
  function limite(quantity) {
    /**
     * Como funciona:
     * 1. Primero hace lo que esta dentro 
     * 2. Campara el max con el min y valida
     */
    return Math.max(Math.min(quantity, MAX_QUANTITY), MIN_QUANTITY);
  }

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

      // Usamos limite() para asegurar que nunca se pase del máximo
      updatedCart[itemExist].quantity = limite(updatedCart[itemExist].quantity + 1);

      if(cart[itemExist]?.quantity >= MAX_QUANTITY) {
        Swal.fire({
          icon: 'info',
          title: 'Límite alcanzado',
          text: `No puedes añadir más de ${MAX_QUANTITY} unidades.`,
          showConfirmButton: true
        });
        return;
      }
      
      setCart(updatedCart);
    } else {
      item.quantity = 1; //Podemos añadir una propiedad quantity para saber la cantidad de veces que se ha añadido
      setCart([...cart, item]);
    }
  }

  //Creamos la funcion removeFromCart para eliminar un item del carrito
  function removeFromCart (id) {
    //Filtramos el carrito para eliminar el item con el id que le pasamos
    //prevCart es el estado anterior del carrito
    setCart(prevCart => prevCart.filter(guitar => guitar.id !== id));
  }

  //Creamos la funcion clearCart para eliminar todos los items del carrito
  function clearCart () {
    setCart([]);
  }

  //Creamos la funcion para disminuir la cantidad de un item del carrito
  function decreaseQuantity (id) {
    //Filtramos el carrito para disminuir la cantidad del item con el id que le pasamos
    setCart(prevCart => prevCart.map(item => {
      if(item.id === id) {
        return {
          ...item, 
          quantity: limite(item.quantity - 1)
        }
      }
      return item;
    }))
  }

  //Creamos la funcion para aumentar la cantidad de un item del carrito
  function increaseQuantity (id) {
    //Filtramos el carrito para aumentar la cantidad del item con el id que le pasamos
    setCart(prevCart => prevCart.map(item => {
      if(item.id === id) {
        return {
          ...item, 
          quantity: limite(item.quantity + 1)
        }
      }
      return item;
    }))
  }

  return (
    <>
      <Header 
        cart={cart} //Le pasamos el carrito al header
        removeFromCart={removeFromCart} //Le pasamos la funcion removeFromCart al header
        clearCart={clearCart} //Le pasamos la funcion clearCart al header
        decreaseQuantity={decreaseQuantity} //Le pasamos la funcion decreaseQuantity al header
        increaseQuantity={increaseQuantity} //Le pasamos la funcion increaseQuantity al header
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


