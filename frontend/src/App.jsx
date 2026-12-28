import './index.css';
import Formulario_Usuario from "./Components/UserForm";
import Lista_Usuarios from "./Components/UserList";
import { Users } from 'lucide-react';
import { useState, useEffect } from 'react';

function App() {

  useEffect(function () {
    fetch("http://localhost:3000/pessoas") 
    .then(function(resposta){
      return resposta.json()
    })
    .then(function(ListaUsuarios){
      SetUsuarios(ListaUsuarios)
    })
  }, []);

  const [usuarios, setUsuarios] = useState([]);

  function Cadastrar_Usuario(NovoUsuario) {
    fetch("http://localhost:3000/pessoa", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(NovoUsuario)
    })
      .then(function (resposta) {
        return (resposta.json())
      })
      .then(function (UsuarioSalvo) {
        setUsuarios([...usuarios, UsuarioSalvo])
      })
  };

  return (
    <div className='mx-auto max-w-6xl px-4 py-8'>
      <header className='mb-8 flex items-center gap-3'>
        <div className='size-12 shrink-0 flex items-center justify-center rounded-xl bg-brand text-white'>
          <Users className='size-6' aria-hidden="true" />
        </div>
        <div>
          <h1 className='text-3xl font-extrabold text-ink'>Cadastro de Usuários</h1>
          <p className=' text-sm text-ink-soft'>Cadastre, edite e remova usuários em um só lugar.</p>
        </div>
      </header>
      <main className='grid gap-8 lg:grid-cols-[400px_1fr]'>
        <Formulario_Usuario aoCadastrar={Cadastrar_Usuario} />
        <Lista_Usuarios usuarios={usuarios} />
      </main>
    </div>
  );
}

export default App;