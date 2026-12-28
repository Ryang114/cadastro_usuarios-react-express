import Card_Usuario from "./UserCard";
import Input from "./UI/Input";
import { useState } from "react";


function PegarQuantidadeUsuarios(Quantidade) {
    if (Quantidade === 1) {
        return "usuário";
    } else {
        return "usuários";
    }
}

function ContagemCardUsuarios(usuarios, UsuariosFiltrados, Cards) {
    if (usuarios.length === 0) {
        return <p className="text-center text-ink-soft py-10">Nenhum usuário cadastrado ainda</p>

    } else if (UsuariosFiltrados.length === 0) {
        return <p className="text-center text-ink-soft py-10">Nenhum usuario foi encontrado</p>
    } else {
        return <div className="grid gap-4 grid-cols-1 md:grid-cols-2">{Cards}</div>
    }

}


function Lista_Usuarios({ usuarios }) {
    const [TextoBusca, setTextoBusca] = useState("");
    const TextoContador = PegarQuantidadeUsuarios(usuarios.length);

    const UsuariosFiltrados = usuarios.filter(function (usuario) {
        return usuario.nome.toLowerCase().includes(TextoBusca.toLowerCase());
    });

    const Cards = UsuariosFiltrados.map(function (usuario) {
        return (
            <Card_Usuario key={usuario.id} nome={usuario.nome} email={usuario.email} nascimento={usuario.nascimento} />
        );


    });

    const Conteudo = ContagemCardUsuarios(usuarios, UsuariosFiltrados, Cards)

    function AlterarBusca(evento) {
        setTextoBusca(evento.target.value);
    }

    return (
        <section>
            <div className="flex flex-col md:flex-row  md:items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold text-ink">Usuários cadastrados</h2>
                    <p className="rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-brand-dark">{usuarios.length}{" "}{TextoContador}</p>
                </div>
                <div className="w-full md:w-70">
                    <Input label="Buscar por nome" id="busca" type="search" placeholder="Digite um nome" EsconderLabel={true} ExibirLupa={true} value={TextoBusca} onChange={AlterarBusca} />
                </div>
            </div>
            {Conteudo}
        </section>
    );
}

export default Lista_Usuarios;