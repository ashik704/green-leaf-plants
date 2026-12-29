import type { CmsItem } from "@/lib/cms";
import PlantArt from "@/components/PlantArt";

const careStyle: Record<string, string> = {
  Easy: "bg-leaf/15 text-leaf-dark",
  Medium: "bg-amber-100 text-amber-800",
  Hard: "bg-deep/10 text-deep",
};

export default function PlantCard({ plant, photo }: { plant: CmsItem; photo: string | null }) {
  const price = plant.price != null ? String(plant.price).trim() : "";
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-leaf/15 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="aspect-[4/3] bg-leaf/10">
        {photo ? (
          <img src={photo} alt={plant.name ?? ""} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-leaf/25 to-leaf/5 p-8">
            <PlantArt className="h-full w-full" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold">{plant.name ?? ""}</h3>
          {plant.care_level && (
            <span
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                careStyle[plant.care_level] ?? "bg-leaf/15 text-deep"
              }`}
            >
              Care: {plant.care_level}
            </span>
          )}
        </div>
        {price && <p className="font-semibold text-leaf-dark">{price}</p>}
        {plant.description && (
          <p className="text-sm leading-relaxed text-deep/75">{plant.description}</p>
        )}
      </div>
    </article>
  );
}
