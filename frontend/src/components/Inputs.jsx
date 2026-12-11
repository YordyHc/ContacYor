export function Input({ type = "text", ...props }) {
  return <input {...props} type={type} />;
}

export function TextInput(props) {
  return <Input {...props} type="text" />;
}

export function EmailInput(props) {
  return <Input {...props} type="email" />;
}

export function PasswordInput(props) {
  return <Input {...props} type="password" />;
}

export function NumberInput(props) {
  return <Input {...props} type="number" />;
}

export function TelInput(props) {
  return <Input {...props} type="tel" />;
}

export function SearchInput(props) {
  return <Input {...props} type="search" />;
}

export function DateInput(props) {
  return <Input {...props} type="date" />;
}

export function CheckboxInput(props) {
  return <Input {...props} type="checkbox" />;
}

export function RadioInput(props) {
  return <Input {...props} type="radio" />;
}

export function FileInput(props) {
  return <Input {...props} type="file" />;
}

export function TextareaInput(props) {
  return <textarea {...props} />;
}

export function SelectInput({ children, ...props }) {
  return <select {...props}>{children}</select>;
}