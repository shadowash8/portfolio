import PageHeader from "@/app/components/ui/page-header";
import SectionHeader from "@/app/components/ui/section-header";

const philosophy = ["free and open-source software", "freedom of information"];
const interests = [
  "linux and unix-like operating systems",
  "digital minimalism",
  "moosic",
  "formula 1",
  "programming",
];

const machines = [
  {
    label: "main",
    name: "arch linux",
    kernel: "cachyos",
    compositor: "nauka",
    note: "my main os installed on the 512gb nvme, i use this everyday",
  },
  {
    label: "side",
    name: "nixos",
    kernel: "lts",
    compositor: "nauka",
    note: "trying to build a nixos config in a vm - might switch from arch to nixos on real hardware",
  },
];

export default function AboutPage() {
  return (
    <section>
      <PageHeader
        eyebrow="about"
        title={
          <>
            hello, i&apos;m <span className="italic">ashwin</span>.
          </>
        }
        description="a tech enthusiast, system tinkerer, and open-source creator. i love building minimalist software that i actually use every day for my own use-case."
      />

      <div className="animate-rise rise-2 space-y-10">
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <SectionHeader title="philosophy" />
            <ul className="space-y-1.5 text-[15px]">
              {philosophy.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="text-subtle">-</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeader title="interests" />
            <p className="text-[15px] leading-relaxed text-secondary">
              {interests.join(" · ")}
            </p>
          </div>
        </div>

        <div>
          <SectionHeader title="workstation" />
          <div className="rounded-xl bg-card p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[15px] font-medium">dell latitude 5420</h3>
              <span className="text-[12px] text-subtle">daily driver</span>
            </div>

            <dl className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                ["cpu", "intel i5 1145g7"],
                ["ram", "16gb"],
                ["storage", "512gb nvme ssd"],
              ].map(([key, value]) => (
                <div key={key}>
                  <dt className="text-[11px] uppercase tracking-[0.1em] text-subtle">
                    {key}
                  </dt>
                  <dd className="mt-0.5 text-[14px]">{value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-4 text-[13.5px] leading-relaxed text-secondary">
              this laptop is a beast - it&apos;s a tiny 14 inches, yet powerful.
            </p>
          </div>
        </div>

        <div>
          <SectionHeader title="operating systems" />
          <div className="grid gap-3 sm:grid-cols-2">
            {machines.map((machine) => (
              <div key={machine.name} className="rounded-xl bg-card p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[15px] font-medium">{machine.name}</h3>
                  <span className="text-[11px] uppercase tracking-[0.1em] text-subtle">
                    {machine.label}
                  </span>
                </div>

                <dl className="mt-3 space-y-1 text-[13px]">
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted">kernel</dt>
                    <dd>{machine.kernel}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted">compositor</dt>
                    <dd>{machine.compositor}</dd>
                  </div>
                </dl>

                <p className="mt-3 text-[13.5px] leading-relaxed text-secondary">
                  {machine.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
