import Image from "next/image";
import LoginForm from "./components/LoginForm";

export default function LoginPage() {
  return (
    <main className="min-h-svh w-full bg-gray-100">
      <section
        className="relative flex min-h-svh w-full overflow-hidden bg-gray-100"
        aria-label="Inicio de sesión"
      >
        <div
          className="absolute inset-y-15 left-4 right-50 rounded-[32px] bg-white shadow-[0_20px_70px_rgba(15,23,42,0.1)] md:rounded-l-[160px]"
          aria-hidden="true"
        />

        <div
          className="absolute inset-y-0 left-0 z-10 hidden w-[54%] overflow-hidden bg-[radial-gradient(circle_at_62%_22%,rgba(63,81,246,0.8),transparent_34%),linear-gradient(145deg,var(--primary)_0%,var(--primary)_48%,#090a75_100%)] [clip-path:ellipse(120%_95%_at_-20%_50%)] md:block"
          aria-hidden="true"
        >
          <span className="absolute -bottom-14 -left-32 h-36 w-72 rotate-[-18deg] rounded-full bg-secondary/75 blur-[1px]" />
          <span className="absolute -bottom-24 -left-24 h-28 w-52 rotate-[-18deg] rounded-full bg-[#4f534c]/75 blur-[1px]" />
        </div>

        <div className="relative z-20 ml-auto flex min-h-svh w-full items-center justify-center p-6 sm:p-8 md:w-[60%]">
          <div className="flex w-full max-w-[400px] flex-col items-center">
            <div className="relative mb-6 h-16 w-52 sm:w-60">
              <Image
                src="/img/logos/ContactYor-logo.png"
                alt="ContactYor"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex min-h-[350px] w-full items-center justify-center rounded-[32px] bg-white px-7 shadow-[0_24px_70px_rgba(15,23,42,0.16)] ring-1 ring-slate-100 sm:px-12 ">
              <LoginForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
