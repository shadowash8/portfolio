import fs from "fs";
import path from "path";
import Image from "next/image";
import PageHeader from "@/app/components/ui/page-header";

function prettyName(filename: string) {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .trim();
}

export default function ShotsPage() {
  const shotsDirectory = path.join(process.cwd(), "public/shots");
  const filenames = fs.readdirSync(shotsDirectory);
  const photos = filenames.filter((file) => file.endsWith(".jpg"));

  return (
    <section>
      <PageHeader
        eyebrow="photography"
        title="shots"
        description="some photos i took - light, places, and things that caught my eye."
      />

      <div className="animate-rise rise-2 columns-1 gap-4 sm:columns-2">
        {photos.map((src) => (
          <figure key={src} className="mb-4 break-inside-avoid">
            <div className="overflow-hidden rounded-xl bg-card">
              <Image
                src={`/shots/${src}`}
                alt={`Photo: ${prettyName(src)}`}
                width={1920}
                height={1080}
                sizes="(max-width: 640px) calc(100vw - 3rem), 320px"
                className="h-auto w-full transition-transform duration-700 ease-out hover:scale-[1.02]"
                quality={75}
              />
            </div>
            <figcaption className="mt-1.5 text-[11px] text-subtle">
              <span className="truncate">{prettyName(src)}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
