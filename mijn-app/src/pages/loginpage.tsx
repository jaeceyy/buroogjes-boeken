import TextInput from "../components/default_input";
import mark from "../assets/mark.svg";
import Login_Illustrations from "../assets/Login_Illustration.svg";
import Button from "../components/button";
import AdminBadge from "../components/admin_badge";

export default function LoginPage() {
  return (
  <main className="flex min-h-[100svh] w-full flex-col overflow-x-hidden lg:flex-row">
    <section className="flex w-full min-w-0 flex-col justify-between gap-5 border-b-2 border-ink bg-cobalt px-5 py-6 sm:gap-7 sm:px-8 sm:py-8 md:px-12 lg:min-h-[100svh] lg:flex-1 lg:border-b-0 lg:border-r-2 lg:px-10 lg:py-10 xl:px-16 2xl:px-20">
      <div className="flex items-center gap-3">
        <img src={mark} alt="" aria-hidden="true" className="h-7 w-auto sm:h-8" />
        <span className="font-display text-xl font-semibold leading-tight tracking-tight text-white sm:text-[26px]">
          Buro<span className="italic">ogappeltjes</span>
        </span>
      </div>

    <div className="flex min-h-0 items-center">
      <img
        src={Login_Illustrations}
        alt=""
        aria-hidden="true"
        className="mx-auto max-h-[180px] w-full max-w-[426px] object-contain sm:max-h-[220px] lg:max-h-[260px] xl:max-h-[320px]"
      />
    </div>

    <h1 className="font-display text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
      Welkom terug,
      <br />
      <em>boekenwurm.</em>
    </h1>
  </section>



  <section className="flex w-full min-w-0 flex-1 items-center justify-center bg-paper px-4 py-8 sm:px-8 sm:py-12 lg:min-h-[100svh] lg:px-6 lg:py-10 xl:px-10">
    <div className="box-border flex w-full max-w-[440px] flex-col gap-4 rounded-xl border-2 border-ink bg-surface p-5 shadow-hard sm:gap-5 sm:p-8">
          <AdminBadge/>

          <h2 className="font-display text-4xl font-semibold text-ink">
            Inloggen
          </h2>

          <form className="grid gap-6">
            <TextInput
              label="E-mailadres"
              type="email"
              placeholder="Voer hier een e-mailadres in."
            />

            <TextInput
              label="Wachtwoord"
              type="password"
              placeholder="Voer hier een wachtwoord in."
            />

            <Button variant="primary" type="submit">Inloggen</Button>
          </form>

          <p className="text-sm text-ink-soft">
            Zonder login kun je alles bekijken. Genres toevoegen, wijzigen of
            verwijderen mag alleen een admin.
          </p>

          <a href="#" className="font-bold text-cobalt">
            Verder zonder inloggen →
          </a>
        </div>
      </section>
    </main>
  );
}