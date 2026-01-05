import logo from './imagenes/logo.png';
import './App.css';
import Boton from './componentes/Boton';
import Pantalla from './componentes/Pantalla';
import BotonClear from './componentes/BotonClear';
import { useState } from 'react'; 
import {evaluate} from 'mathjs';


function App() {

    const [input, setInput]=useState('');

    const agregarInput = val =>{ 
      setInput(input+val);
    };

    const calcularResultado=()=>{
      setInput(evaluate(input));
    };



        const botones = [
      ['1', '2', '3', '+'],
      ['4', '5', '6', '-'],
      ['7', '8', '9', '*'],
      ['=', '0', '.', '/']
    ];



  return (
    <div className="App">
      <div className='freecodecamp-logo-contenedor'>
        <img src={logo} className='freecodecamp-logo' alt='Logo de Jean sanchez DEV' />

      </div>
        <div className="contenedor-calculadora">
          <Pantalla input={input}/>
         
        {botones.map((fila, indexFila) => (
          <div className="fila" key={indexFila}>
            {fila.map((valor, indexBoton) => (
              <Boton
                    key={indexBoton}
                    manejarClick={
                      valor === '='
                        ? calcularResultado
                        : agregarInput
                    }
                  >
                    {valor}
                  </Boton>

            ))}
          </div>
        ))}
        <BotonClear manejarClear={() =>setInput('')}>
          LImpiar
          </BotonClear>
      </div>


      
    </div>
  );
}

export default App;
