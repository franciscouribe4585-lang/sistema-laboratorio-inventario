import React, { useState } from "react";

function App() {
  const [existencia, setExistencia] = useState("");
  const [consumo, setConsumo] = useState("");

  return (
    <div style={{ padding: 20 }}>
      <h1>Sistema de Laboratorio</h1>

      <h3>Registro de Existencias</h3>
      <input
        placeholder="Material"
        onChange={(e) => setExistencia(e.target.value)}
      />
      <button>Registrar</button>

      <h3>Registro de Consumos</h3>
      <input
        placeholder="Material"
        onChange={(e) => setConsumo(e.target.value)}
      />
      <button>Registrar consumo</button>

      <h3>Alertas</h3>
      <p>Material bajo: Guantes</p>

      <h3>Roles</h3>
      <p>Administrador | Personal | Director</p>
    </div>
  );
}

export default App;
