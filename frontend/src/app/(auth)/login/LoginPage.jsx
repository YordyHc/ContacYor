import Image from "next/image";
import LoginForm from "./components/LoginForm";

export default function LoginPage() {
  return (
    <main className="min-h-svh w-full bg-gray-100">
      <section
        className="relative flex min-h-svh w-full flex-col overflow-hidden bg-gray-100 md:flex-row"
        aria-label="Inicio de sesión"
      >
        <div
          className="absolute inset-y-15 left-4 right-4 lg:right-22 xl:right-50 hidden rounded-[32px] bg-white shadow-[0_20px_70px_rgba(15,23,42,0.1)] md:block md:rounded-l-[160px]"
          aria-hidden="true"
        />

        <div
          className="absolute inset-x-0 top-0 z-10 h-[65svh] md:h-[50svh] overflow-hidden rounded-b-[50%] bg-[radial-gradient(circle_at_62%_22%,rgba(63,81,246,0.8),transparent_34%),linear-gradient(145deg,var(--primary)_0%,var(--primary)_48%,#090a75_100%)] md:inset-y-0 md:left-0 md:right-auto md:h-auto md:w-[54%] md:rounded-none md:[clip-path:ellipse(120%_95%_at_-20%_50%)]"
          aria-hidden="true"
        >
          <div className="absolute inset-0 hidden items-center justify-center md:inset-y-0 md:left-0 md:right-auto md:flex md:w-[90%]">
            <Image
              src="/img/decoration/reunion.png"
              alt=""
              width={228}
              height={228}
              sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, (min-width: 640px) 190px, 168px"
              className="h-auto w-[168px] object-contain sm:w-[190px] md:w-full md:max-w-[420px]"
            />
          </div>
          <span className="absolute -bottom-14 -left-32 hidden h-36 w-72 rotate-[-18deg] rounded-full bg-secondary/75 blur-[1px] md:block" />
          <span className="absolute -bottom-24 -left-24 hidden h-28 w-52 rotate-[-18deg] rounded-full bg-[#4f534c]/75 blur-[1px] md:block" />
        </div>

        <div className="relative z-20 ml-auto flex w-full flex-col items-center px-4 pb-8 pt-[120px] sm:px-8 md:min-h-svh md:w-[52%] lg:w-[57%] xl:w-[60%] md:justify-center md:py-8">
          <div className="flex w-full max-w-[400px] lg:max-w-[350px] xl:max-w-[400px] min-w-0 flex-col items-center">
            <div className="relative flex min-h-0 w-full flex-col items-center justify-center rounded-[32px] bg-white px-6 py-6 shadow-[0_24px_70px_rgba(15,23,42,0.16)] ring-1 ring-slate-100 sm:px-8 md:mt-[88px] md:min-h-[350px] md:px-12 md:py-8">
              <div className="relative mb-4 h-12 w-52 sm:w-60 md:absolute md:-top-[88px] md:left-1/2 md:mb-0 md:h-16 md:-translate-x-1/2">
                <Image
                  src="/img/logos/ContactYor-logo.png"
                  alt="ContactYor"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <LoginForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
