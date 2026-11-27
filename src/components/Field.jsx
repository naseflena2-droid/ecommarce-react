export default function Field({
  formik,
  name,
  label,
  type = 'text',
  placeholder,
  as = 'input',
}) {
  const fieldProps = formik.getFieldProps(name);
  const error = formik.errors[name];
  const touched = formik.touched[name];

  const InputElement = as;

  return (
    <div className="mb-4">
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>

      <InputElement
        {...fieldProps}
        type={type}
        placeholder={placeholder}
        className="input w-full"
      />

      {touched && error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}