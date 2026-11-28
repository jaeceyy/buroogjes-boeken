import Navbar from "../components/navbar"
import TextInput from "../components/default_input";
import Button from "../components/button";

export default function Boeken(){
    return (
        <main className="min-h-screen w-full bg-paper">
            <Navbar/>
                <section className="mx-auto w-full max-w-[1440px] px-5 pt-8 pb-12 sm:px-8 sm:pt-10 sm:pb-16 lg:px-20 lg:pt-14 lg:pb-[180px]">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <header className="flex flex-col gap-3">
                        <p className="font-mono text-xs font-medium leading-[1.2] tracking-[0.96px] uppercase text-ink-soft">
                        Collectie · ... boeken
                        </p>

                        <div className="flex flex-wrap items-center gap-4">
                        <h1 className="font-display text-4xl font-semibold leading-none tracking-[-0.03em] text-ink sm:text-6xl lg:text-[72px]">
                            Alle <em>boeken</em>
                        </h1>

                        <span
                            aria-hidden="true"
                            className="h-9 w-9 shrink-0 rotate-12 border-2 border-ink bg-sunny sm:h-12 sm:w-12"
                        />
                        </div>
                    </header>

                    <div className="flex w-full min-w-0 items-center gap-3 lg:w-auto">
                        <div className="min-w-0 flex-1 lg:w-[270px] lg:flex-none">
                        <TextInput
                            type="search"
                            placeholder="Zoek op titel..."
                            className="h-[52px]"
                        />
                        </div>

                        <Button shadow="hard" className="shrink-0">
                        + Nieuw boek
                        </Button>
                    </div>
                    </div>

                    <div className="mt-8 grid gap-6 sm:mt-12">
                        {/* hier komen boeken */}
                    </div>
                </section>
        </main>
    )
}