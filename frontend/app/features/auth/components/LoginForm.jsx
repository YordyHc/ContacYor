import { SubmitButton } from "@/app/shared/components/Button";
import {
  EmailInput,
  PasswordInput,
} from "@/app/shared/components/Inputs";

export default function LoginForm() {
  return (
    <form>
      <label htmlFor="login-email">Correo electrónico</label>
      <EmailInput
        id="login-email"
        name="email"
        autoComplete="email"
        required
      />

      <label htmlFor="login-password">Contraseña</label>
      <PasswordInput
        id="login-password"
        name="password"
        autoComplete="current-password"
        required
      />

      <SubmitButton>Iniciar sesión</SubmitButton>
    </form>
  );
}