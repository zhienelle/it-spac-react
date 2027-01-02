export default function FormField({
    name, label, type = "text", value = "", onChange,
    autoComplete, required = false, wide = false, rows = 4, options = [], placeholder, selectPlaceholder = "Select an option", min, max, step,
}) {
    const inputProps = { name, value, onChange, required, autoComplete };

    return (
        <label className={wide ? "consult-wide" : undefined}>
            {label}
            {required && <> <span aria-hidden="true">*</span></>}
            {type === "textarea" ? (
                <textarea {...inputProps} rows={rows} placeholder={placeholder} />
            ) : type === "select" ? (
                <select {...inputProps}>
                    <option value="">{selectPlaceholder}</option>
                    {options.map(option => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            ) : (
                <input {...inputProps} type={type} placeholder={placeholder} min={min} max={max} step={step} />
            )}
        </label>
    );
}
