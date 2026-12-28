import { CircleAlert, Search } from "lucide-react";

function PegarClasseBorda(error) {
    if (error)
        return "border-danger";

    else
        return "border-field"
}

function PegarMessagemErro(error, idErro) {
    if (error)
        return <p id={idErro} className="mt-1.5 text-sm text-danger flex items-center gap-1.5">
            <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
            {error}
        </p>
    else
        return null;
}

function PegarCampoInvalido(error) {
    if (error)
        return true;
    else
        return false;
}

function PegarIdErro(error, id) {
    if (error)
        return `${id}-erro`
    else
        return undefined
}

function RecebeLabel(EsconderLabel) {
    if (EsconderLabel === true)
        return 'sr-only'
    else
        return "mb-1.5 block text-sm font-semibold text-ink"

}

function AjustarIconeInput(ExibirLupa) {
    if (ExibirLupa === true)
        return ("h-11 w-full rounded-field border pl-10 pr-3 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand");

    else
        return ("h-11 w-full rounded-field border px-3 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand")
}

function PegarLupa(ExibirLupa) {
    if (ExibirLupa === true)
        return <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft pointer-events-none" aria-hidden="true" />;
    else
        return null;
}

function Input({ label, id, error, EsconderLabel = false, ExibirLupa = false, ...props }) {
    const IdErro = PegarIdErro(error, id);
    const ClasseBorda = PegarClasseBorda(error);
    const MensagemErro = PegarMessagemErro(error, IdErro);
    const CampoInvalido = PegarCampoInvalido(error);
    const InvisivelTituloLabel = RecebeLabel(EsconderLabel);
    const EspacoAjustado = AjustarIconeInput(ExibirLupa);
    const ExibicaoLupaBusca = PegarLupa(ExibirLupa);
    return (
        <div>
            <label
                htmlFor={id}
                className={InvisivelTituloLabel}>
                {label}
            </label>
            <div className="relative">
                {ExibicaoLupaBusca}
                <input id={id}
                    aria-invalid={CampoInvalido}
                    aria-describedby={IdErro}
                    className={`${EspacoAjustado} ${ClasseBorda}`}
                    {...props} />  
            </div>
            {MensagemErro}
        </div>
    );
}

export default Input