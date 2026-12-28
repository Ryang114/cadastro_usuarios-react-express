import { Mail, Calendar, Pencil, Trash2 } from "lucide-react";

function FormatarData(DataOriginal) {

    if (!DataOriginal) {
        return "";

    } else {

        const [ano, mes, dia] = DataOriginal.split("-");
        return `${dia}/${mes}/${ano}`;
    }

};

function Card_Usuario({ nome, email, nascimento }) {

    return (
        <article className="rounded-card border border-line bg-surface p-5">
            <p className="font-semibold text-ink">
                {nome}
            </p>

            <p className="text-sm text-ink-soft flex items-center gap-1.5">
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                {email}
            </p>

            <p className="text-sm text-ink-soft flex items-center gap-1.5">
                <Calendar className="size-4 shrink-0" aria-hidden="true" />
                {FormatarData(nascimento)}
            </p>
            <div className="mt-4 flex gap-4">
                <button type="button" className="inline-flex items-center h-11 rounded-field px-4 font-semibold text-brand-dark hover:bg-brand-soft cursor-pointer focus-visible:outline-offset-2 focus-visible:outline-brand focus-visible:outline-2 justify-center gap-2">
                    <Pencil className="size-4 shrink-0" aria-hidden="true"/>Editar
                </button>
                <button type="button" className="inline-flex items-center h-11 rounded-field px-4 font-semibold text-danger hover:bg-danger-soft cursor-pointer focus-visible:outline-offset-2 focus-visible:outline-brand gap-2 focus-visible:outline-2 justify-center">
                    <Trash2 className="size-4 shrink-0" aria-hidden="true"/>Excluir
                </button>
            </div>
        </article>

    );
}

export default Card_Usuario