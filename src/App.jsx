<<<<<<< HEAD
import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import MenuPizarra from "./components/MenuPizarra";
import { obtenerPlatos } from "./services/api";

function App() {

  const [menu, setMenu] = useState(() => {
    try {
      const saved = localStorage.getItem("cocina_chilena_menu");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Error cargando localStorage:", error);
      return [];
    }
  });

  const [loading, setLoading] = useState(menu.length === 0);
  const [error, setError] = useState("");


  const cargarDatos = async () => {
    try {
      setLoading(true);
      setError("");

      const platos = await obtenerPlatos();


      if (menu.length === 0) {
        setMenu(platos);
      }
    } catch (err) {
      setError("No fue posible cargar los platos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (menu.length === 0) {
      cargarDatos();
    }
  }, []);


  useEffect(() => {
    localStorage.setItem(
      "cocina_chilena_menu",
      JSON.stringify(menu)
    );
  }, [menu]);


  const agregarPrecio = (idMeal, precio) => {
    const valor = Number(precio);

    if (Number.isNaN(valor) || valor < 0) {
      alert("Ingrese un precio válido.");
      return;
    }

    setMenu((prev) =>
      prev.map((plato) =>
        plato.idMeal === idMeal
          ? {
            ...plato,
            precio: valor,
          }
          : plato
      )
    );
  };


  const cambiarDisponibilidad = (idMeal) => {
    setMenu((prev) =>
      prev.map((plato) =>
        plato.idMeal === idMeal
          ? {
            ...plato,
            disponible: !plato.disponible,
          }
          : plato
      )
    );
  };


  const eliminarPlato = (idMeal) => {
    if (!window.confirm("¿Eliminar este plato?")) return;

    setMenu((prev) =>
      prev.filter((plato) => plato.idMeal !== idMeal)
    );
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="mensaje">
          <h2>Cargando menú...</h2>
        </main>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <main className="mensaje">
          <h2>{error}</h2>

          <button onClick={cargarDatos}>
            Reintentar
          </button>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="contenedor">
        <MenuPizarra
          menu={menu}
          agregarPrecio={agregarPrecio}
          cambiarDisponibilidad={cambiarDisponibilidad}
          eliminarPlato={eliminarPlato}
        />
      </main>
    </>
  );
}

export default App;
=======
import { useState } from 'react'
import { getPlatos } from './services/api'
import { Navbar } from './components/Navbar'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <h1>
      tal
    </h1>
  )
}

export default App
>>>>>>> 37ff331388af33e5a996d0c8825aa390baa1cea4
