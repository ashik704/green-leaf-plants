import { getSingleton, getItems, fileUrl } from "@/lib/cms";
import PlantArt from "@/components/PlantArt";
import Parallax from "@/components/Parallax";
import Reveal from "@/components/Reveal";
import PlantCard from "@/components/PlantCard";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [home, plants] = await Promise.all([
    getSingleton("green_leaf_plants_2_home_page"),
    getItems("green_leaf_plants_2_plants", { sort: "name" }),
  ]);
  const photos = await Promise.all(plants.map((p) => fileUrl(p.photo)));

  return (
    <>
      <section className="overflow-hidden bg-gradient-to-b from-leaf/15 to-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div className="space-y-6">
            <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
              {home.hero_title ?? ""}
            </h1>
            {home.welcome_line && (
              <p className="text-xl leading-relaxed text-deep/80">{home.welcome_line}</p>
            )}
            <a
              href="#plants"
              className="inline-flex rounded-full bg-leaf px-6 py-3 font-medium text-white transition hover:bg-leaf-dark focus:outline-none focus-visible:ring-4 focus-visible:ring-leaf/40"
            >
              Browse plants
            </a>
          </div>
          <Parallax className="mx-auto w-full max-w-md">
            <PlantArt animated className="h-auto w-full" />
          </Parallax>
        </div>
      </section>

      <section id="plants" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
        <h2 className="mb-12 text-center text-4xl font-bold tracking-tight">Our plants</h2>
        {plants.length === 0 ? (
          <p className="text-center text-deep/70">Our plant selection is coming soon.</p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {plants.map((plant, i) => (
              <Reveal key={plant.id ?? i} delay={(i % 3) * 120} className="h-full">
                <PlantCard plant={plant} photo={photos[i]} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
