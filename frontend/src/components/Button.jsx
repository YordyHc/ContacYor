export function Button({ type = "button", children, ...props }) {
  return (
    <button {...props} type={type}>
      {children}
    </button>
  );
}

export function SubmitButton(props) {
  return <Button {...props} type="submit" />;
}

export function ResetButton(props) {
  return <Button {...props} type="reset" />;
}