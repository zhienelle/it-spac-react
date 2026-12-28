export default function FormField({
    name, label, type = "text", value = "", onChange,
    autoComplete, required = false, wide = false, rows = 4, options = [],
}) {
    const inputProps = { name, value, onChange, required, autoComplete };

    return (
        <label className={wide ? "consult-wide" : undefined}>
            {label}
            {required && <> <span aria-hidden="true">*</span></>}
            {type === "textarea" ? (
                <textarea {...inputProps} rows={rows} />
            ) : type === "select" ? (
                <select {...inputProps}>
                    <option value="">Select an option</option>
                    {options.map(option => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            ) : (
                <input {...inputProps} type={type} />
            )}
        </label>
    );
}
