import React, { useState } from "react";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

// Configuração Firebase
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_PROJECT.firebaseapp.com",
  projectId: "SEU_PROJECT_ID",
  storageBucket: "SEU_PROJECT.appspot.com",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

function PainelADM() {
  const [formData, setFormData] = useState({
    nomeResort: "",
    tipoPacote: "",
    custo: "",
    impostos: "",
    taxas: "",
    paisesPermitidos: "",
    paisesProibidos: "",
    anotacoes: "",
    extras: []
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addExtraField = () => {
    setFormData({ ...formData, extras: [...formData.extras, ""] });
  };

  const handleExtraChange = (index, value) => {
    const newExtras = [...formData.extras];
    newExtras[index] = value;
    setFormData({ ...formData, extras: newExtras });
  };

  const salvarPacote = async () => {
    try {
      await addDoc(collection(db, "pacotes"), formData);
      alert("Pacote salvo com sucesso!");
    } catch (e) {
      console.error("Erro ao salvar: ", e);
    }
  };

  return (
    <div>
      <h2>Painel Administrativo</h2>
      <input name="nomeResort" placeholder="Nome do Resort" onChange={handleChange} />
      <input name="tipoPacote" placeholder="Tipo de Pacote" onChange={handleChange} />
      <input name="custo" placeholder="Custo" onChange={handleChange} />
      <input name="impostos" placeholder="Impostos" onChange={handleChange} />
      <input name="taxas" placeholder="Taxas Hoteleiras" onChange={handleChange} />
      <input name="paisesPermitidos" placeholder="Países Permitidos" onChange={handleChange} />
      <input name="paisesProibidos" placeholder="Países Proibidos" onChange={handleChange} />
      <textarea name="anotacoes" placeholder="Anotações" onChange={handleChange}></textarea>

      <h3>Campos Extras</h3>
      {formData.extras.map((extra, index) => (
        <input
          key={index}
          placeholder={`Extra ${index + 1}`}
          value={extra}
          onChange={(e) => handleExtraChange(index, e.target.value)}
        />
      ))}
      <button onClick={addExtraField}>Adicionar Campo Extra</button>

      <button onClick={salvarPacote}>Salvar Pacote</button>
    </div>
  );
}

export default PainelADM;
