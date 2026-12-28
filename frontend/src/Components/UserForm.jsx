import Input from "./UI/Input";
import Button from "./UI/Button";
import { Plus } from "lucide-react";
import { useState } from "react";

function Validar_email(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function Formulario_Usuario({ aoCadastrar }) {
    const [nome, setNome] = useState("");

    function AlterarNome(evento) {
        setNome(evento.target.value);
    }
    const [email, setEmail] = useState("");

    function AlterarEmail(evento) {
        setEmail(evento.target.value);
    }
    const [nascimento, setNascimento] = useState("");

    function AlterarDataNascimento(evento) {
        setNascimento(evento.target.value);
    }

    function EnviarFormulario(evento) {
        evento.preventDefault();
        if (!Validar_email(email)) {
            setErroEmail("Email invalido");
            return;
        }
        setErroEmail("");
        const NovoUsuario = { nome, email, nascimento };
        
        aoCadastrar(NovoUsuario);
        setNome("");
        setEmail("");
        setNascimento("");
    }
    const [erroEmail, setErroEmail] = useState("");


    return (
        <section className="rounded-card border border-line bg-surface p-6 shadow-sm">
            <h2 className="text-xl font-bold text-ink mb-4">Novo usuário</h2>
            <form className="flex flex-col gap-4" onSubmit={EnviarFormulario}>
                <Input label="Nome completo" id="name" type="text" value={nome} onChange={AlterarNome} />
                <Input label="E-mail" id="email" type="email" error={erroEmail} value={email} onChange={AlterarEmail} />
                <Input label="Data de nascimento" id="nascimento" type="date" value={nascimento}
                    onChange={AlterarDataNascimento} />
                <Button type="submit">
                    <Plus className="size-5 shrink-0" aria-hidden="true" />
                    Cadastrar usuário
                </Button>
            </form>
        </section>
    );
}

export default Formulario_Usuario;