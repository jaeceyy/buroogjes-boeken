import Navbar from "../components/navbar";
import CollectionPage from "../components/CollectionPage";

export default function Boeken() {
  return (
    <main className="min-h-screen w-full bg-paper">
      <Navbar />

      <section className="mx-auto w-full max-w-[1440px] px-5 pt-8 pb-12 sm:px-8 sm:pt-10 sm:pb-16 lg:px-20 lg:pt-14 lg:pb-[180px]">
        <CollectionPage
          collection="Collectie · ... boeken"
          title={<>Alle <em>boeken</em></>}
          searchPlaceholder="Zoek op titel..."
          actionLabel="Nieuw boek"
        />

        <div className="mt-8 grid gap-6 sm:mt-12">
          {/* hier komen boeken */}
        </div>
      </section>
    </main>
  );
}