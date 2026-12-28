function Button({ children, type = "button", ...props }) {
    return (
        <button
            type={type}
            className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-5 font-bold text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50"
            {...props}>

            {children}
        </button>
    );
}

export default Button