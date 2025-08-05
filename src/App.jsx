import React, {useState} from "react";

function App() {

const [numero1, setNumero1] = useState(0)
const [numero2, setNumero2] = useState(0)
const [resultado, setResultado] = useState(0)

const somar = (e) => {
  e.preventDefault()
  setResultado(numero1 + numero2)

}



  return (
    <div>
      <form action="">
        <input type="number" id="numero-1" onChange={(e) => setNumero1(e.target.valueAsNumber)} />
        <input type="number" id="numero-2" onChange={(e) => setNumero2(e.target.valueAsNumber)} />
  
      <button onClick={somar}>Somar</button>
      </form>
      {resultado !== 0 && <p>Resultado: {resultado}</p>}
    </div>
  )
}

export default App;