import { useState } from 'react';
import Saludo from './Saludo';
import Despedida from './Despedida';
import Presentacion from './Presentacion';

function Hola () {
  const [count, setCount] = useState(0);
  return (
  <>
  <h1>Hola mundo desde reactjs</h1>
  <Saludo/>
  <Presentacion/>
  <Despedida/>
  </>
);
}

export default Hola