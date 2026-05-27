import React, { useState } from "react";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs } from "firebase/firestore";

// Configuração Firebase (mesma usada no ADM)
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

function AtendimentoCliente() {
  const [cliente, setCliente] = useState({
    nome: "",
    sexo: "",
    estadoCivil: "",
    paisNativo: "",
    paisOrigem: "",
    acompanhantes: "",
    preferencias: ""
  });

  const [resultados, setResultados] = useState([]);

  const handleChange = (e) => {
    setCliente({ ...cliente, [e.target.name]: e.target.value });
  };

  const salvarCliente = async () => {
    try {
      await addDoc(collection(db, "clientes"), cliente);
      alert("Cliente salvo com sucesso!");
    } catch (e) {
      console.error("Erro ao salvar cliente: ", e);
    }
  };

  const buscarPacotes = async () => {
    const querySnapshot = await getDocs(collection(db, "pacotes"));
    const pacotes = [];
    querySnapshot.forEach((doc) => {
      const pacote = doc.data();

      // Lógica de filtro simples
      if (
        pacote.tipoPacote.toLowerCase().includes(cliente.preferencias.toLowerCase()) &&
        !pacote.paisesProibidos.toLowerCase().includes(cliente.paisOrigem.toLowerCase())
      ) {
        pacotes.push(pacote);
      }
    });
    setResultados(pacotes);
  };

  return (
    <div>
      <h2>Atendimento ao Cliente</h2>
      <input name="nome" placeholder="Nome do Cliente" onChange={handleChange} />
      <input name="sexo" placeholder="Sexo" onChange={handleChange} />
      <input name="estadoCivil" placeholder="Estado Civil" onChange={handleChange} />
      <input name="paisNativo" placeholder="País Nativo" onChange={handleChange} />
      <input name="paisOrigem" placeholder="País de Origem" onChange={handleChange} />
      <input name="acompanhantes" placeholder="Acompanhantes" onChange={handleChange} />
      <input name="preferencias" placeholder="Preferências" onChange={handleChange} />

      <button onClick={salvarCliente}>Salvar Cliente</button>
      <button onClick={buscarPacotes}>Buscar Pacotes Compatíveis</button>

      <h3>Resultados</h3>
      <ul>
        {resultados.map((pacote, index) => (
          <li key={index}>
            {pacote.nomeResort} - {pacote.tipoPacote} - {pacote.custo}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AtendimentoCliente;