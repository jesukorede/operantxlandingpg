import PilotForm from "@/components/PilotForm";
import SafeImage from "@/components/SafeImage";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-white text-zinc-900">
      <header className="sticky top-0 z-20 border-b border-zinc-200/70 bg-white/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="relative h-8 w-8 overflow-hidden rounded-lg bg-zinc-950">
              <div className="absolute inset-0 grid place-items-center">
                <SafeImage
                  src="/Logo.svg"
                  alt="OperantX logo"
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                  fallback={<div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400" />}
                />
              </div>
            </div>
            <span className="text-sm font-semibold tracking-tight">OperantX</span>
          </div>
          <a
            href="#apply"
            className="inline-flex h-10 items-center justify-center rounded-full bg-zinc-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
          >
            Join the Pilot
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-[-240px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-br from-indigo-200/70 to-cyan-200/70 blur-3xl" />
          </div>

          <div className="mx-auto w-full max-w-6xl px-6 pb-14 pt-16 sm:pb-20 sm:pt-20">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-zinc-950 sm:text-5xl">
                OperantX is a decentralized marketplace connecting machines,
                operators, and engineers to real-world jobs.
              </h1>
              <p className="mt-5 text-pretty text-lg leading-8 text-zinc-600">
                Built on peaq, OperantX enables machine owners to earn, skilled
                humans to find work, and businesses to access on-demand machine
                services.
              </p>

              <div className="mt-8 flex justify-center">
                <a
                  href="#apply"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-7 text-base font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800"
                >
                  Join the Pilot
                </a>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-left shadow-sm">
                  <p className="text-sm font-semibold">For machine owners</p>
                  <p className="mt-1 text-sm text-zinc-600">
                    Monetize idle capacity with real jobs.
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-left shadow-sm">
                  <p className="text-sm font-semibold">For operators & engineers</p>
                  <p className="mt-1 text-sm text-zinc-600">
                    Find consistent machine-based work.
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-left shadow-sm">
                  <p className="text-sm font-semibold">For businesses</p>
                  <p className="mt-1 text-sm text-zinc-600">
                    Hire machines + humans in one flow.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20">
          <div className="grid gap-10 sm:grid-cols-12">
            <div className="sm:col-span-4">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                The Problem
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Real-world work depends on machines and skilled people, but the
                market to coordinate them is fragmented.
              </p>
            </div>
            <div className="sm:col-span-8">
              <ul className="grid gap-4">
                <li className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <p className="font-medium text-zinc-950">
                    Machines create value but are hard to access, expensive,
                    and underutilized
                  </p>
                </li>
                <li className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <p className="font-medium text-zinc-950">
                    Skilled operators & engineers struggle to find consistent,
                    machine-based work
                  </p>
                </li>
                <li className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <p className="font-medium text-zinc-950">
                    Businesses lack a trustless way to hire machines + humans
                    together
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20">
          <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm sm:p-10">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
              The Solution: OperantX
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-600">
              OperantX brings machines and skilled humans into a single
              marketplace so real-world work can be listed, matched, and paid
              for with clear rules.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-zinc-200 p-6">
                <div className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
                  <p className="text-sm font-semibold text-zinc-950">
                    Machine Jobs
                  </p>
                </div>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  Machines listed as on-chain assets (RWA).
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-200 p-6">
                <div className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <p className="text-sm font-semibold text-zinc-950">
                    Human Skills
                  </p>
                </div>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  Operators & engineers offer verified services.
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-200 p-6">
                <div className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                  <p className="text-sm font-semibold text-zinc-950">
                    Trustless Matching
                  </p>
                </div>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  Smart contracts coordinate work & payment.
                </p>
              </div>
            </div>

            <p className="mt-8 text-sm font-medium text-zinc-950">
              Machines and humans finally work in the same economic system.
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20">
          <div className="grid gap-10 sm:grid-cols-12">
            <div className="sm:col-span-4">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                How It Works
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                A simple flow that stays non-technical.
              </p>
            </div>
            <div className="sm:col-span-8">
              <ol className="grid gap-4">
                <li className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <details className="group">
                    <summary className="cursor-pointer list-none">
                      <p className="text-sm font-semibold text-zinc-950">
                        1. Machines are registered
                      </p>
                      <p className="mt-1 text-sm leading-6 text-zinc-600">
                        Tokenized / represented on-chain.
                      </p>
                    </summary>
                    <div className="mt-3 space-y-2 text-sm leading-6 text-zinc-600">
                      <p>
                        A machine owner creates a listing with basic details like
                        location, availability, capabilities, and service terms.
                      </p>
                      <p>
                        On-chain representation helps prove ownership and usage
                        rights so businesses can book with confidence.
                      </p>
                    </div>
                  </details>
                </li>
                <li className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <details className="group">
                    <summary className="cursor-pointer list-none">
                      <p className="text-sm font-semibold text-zinc-950">
                        2. Humans list skills
                      </p>
                      <p className="mt-1 text-sm leading-6 text-zinc-600">
                        Operate, maintain, program, monitor.
                      </p>
                    </summary>
                    <div className="mt-3 space-y-2 text-sm leading-6 text-zinc-600">
                      <p>
                        Operators and engineers publish what they can do (e.g.
                        CNC operation, robot programming, maintenance) and where
                        they can work.
                      </p>
                      <p>
                        Verification can start manual during the pilot and become
                        stronger over time with reputation and on-chain history.
                      </p>
                    </div>
                  </details>
                </li>
                <li className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <details className="group">
                    <summary className="cursor-pointer list-none">
                      <p className="text-sm font-semibold text-zinc-950">
                        3. Jobs are created
                      </p>
                      <p className="mt-1 text-sm leading-6 text-zinc-600">
                        By businesses or protocols.
                      </p>
                    </summary>
                    <div className="mt-3 space-y-2 text-sm leading-6 text-zinc-600">
                      <p>
                        A business posts a job like “3D print 500 parts” or “robot
                        inspection run,” including timeline, location, and budget.
                      </p>
                      <p>
                        Jobs can require both a machine and a human operator, so
                        the work is delivered end-to-end.
                      </p>
                    </div>
                  </details>
                </li>
                <li className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <details className="group">
                    <summary className="cursor-pointer list-none">
                      <p className="text-sm font-semibold text-zinc-950">
                        4. Smart contracts handle payment & verification
                      </p>
                      <p className="mt-1 text-sm leading-6 text-zinc-600">
                        Clear coordination of work, escrow, and settlement.
                      </p>
                    </summary>
                    <div className="mt-3 space-y-2 text-sm leading-6 text-zinc-600">
                      <p>
                        Payments can be held in escrow and released when the job
                        is completed and confirmed.
                      </p>
                      <p>
                        During MVP, verification can be manual; later it can use
                        machine data feeds and on-chain reputation.
                      </p>
                    </div>
                  </details>
                </li>
              </ol>
              <p className="mt-4 text-sm text-zinc-500">
                This section can later become a diagram.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20">
          <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm sm:p-10">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
              Why OperantX is Built on peaq
            </h2>
            <ul className="mt-6 grid gap-3 text-sm leading-6 text-zinc-600 sm:grid-cols-2">
              <li className="rounded-2xl border border-zinc-200 p-5">
                Native support for Machine RWAs
              </li>
              <li className="rounded-2xl border border-zinc-200 p-5">
                Designed for DePIN & machine economies
              </li>
              <li className="rounded-2xl border border-zinc-200 p-5">
                Enables machine identity, ownership & usage rights
              </li>
              <li className="rounded-2xl border border-zinc-200 p-5">
                Perfect for real-world automation use cases
              </li>
            </ul>
            <p className="mt-6 text-sm font-medium text-zinc-950">
              OperantX is not portable to just any chain — it is native to peaq.
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20">
          <div className="grid gap-10 sm:grid-cols-12">
            <div className="sm:col-span-4">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                MVP Scope
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                What exists / what we’re building now.
              </p>
            </div>
            <div className="sm:col-span-8">
              <ul className="grid gap-3">
                <li className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-medium text-zinc-950">
                    Machine listing
                  </p>
                  <p className="mt-1 text-sm leading-6 text-zinc-600">
                    Basic metadata and availability.
                  </p>
                </li>
                <li className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-medium text-zinc-950">
                    Human skill profiles
                  </p>
                  <p className="mt-1 text-sm leading-6 text-zinc-600">
                    Operators & engineers.
                  </p>
                </li>
                <li className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-medium text-zinc-950">
                    Job posting & matching
                  </p>
                </li>
                <li className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-medium text-zinc-950">
                    Manual verification + basic smart contracts
                  </p>
                </li>
                <li className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-medium text-zinc-950">
                    Testnet deployment on peaq
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20">
          <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm sm:p-10">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
              What Comes Next
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-600">
              Post-MVP roadmap focused on data, reputation, and real pilots.
            </p>
            <ul className="mt-6 grid gap-3 text-sm leading-6 text-zinc-600 sm:grid-cols-2">
              <li className="rounded-2xl border border-zinc-200 p-5">
                Automated machine data feeds
              </li>
              <li className="rounded-2xl border border-zinc-200 p-5">
                On-chain reputation & performance scoring
              </li>
              <li className="rounded-2xl border border-zinc-200 p-5">
                DAO governance for disputes
              </li>
              <li className="rounded-2xl border border-zinc-200 p-5">
                Multi-region pilots
              </li>
              <li className="rounded-2xl border border-zinc-200 p-5 sm:col-span-2">
                Enterprise & city partnerships
              </li>
            </ul>
          </div>
        </section>

        <section
          id="apply"
          className="mx-auto w-full max-w-6xl px-6 pb-20 pt-14 sm:pb-24 sm:pt-20"
        >
          <div className="grid gap-8 rounded-3xl border border-zinc-200 bg-zinc-950 p-8 text-white shadow-sm sm:grid-cols-12 sm:p-10">
            <div className="sm:col-span-7">
              <h2 className="text-2xl font-semibold tracking-tight">
                Team / Contact
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-6 text-zinc-200">
                <p>
                  <span className="font-semibold text-white">Project Lead:</span>{" "}
                  Benjamin Korede
                </p>
                <p>
                  <span className="font-semibold text-white">Role:</span> Founder
                  / Product Lead
                </p>
                <p>
                  <span className="font-semibold text-white">Contact:</span>{" "}
                  <a
                    className="underline underline-offset-4 hover:text-white"
                    href="mailto:benjaminkoredejesu@gmail.com"
                  >
                    benjaminkoredejesu@gmail.com
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-white">Telegram:</span>{" "}
                  <a
                    className="underline underline-offset-4 hover:text-white"
                    href="https://t.me/jaykayy001"
                    target="_blank"
                    rel="noreferrer"
                  >
                    t.me/jaykayy001
                  </a>
                </p>
              </div>
            </div>
            <div className="sm:col-span-5 sm:text-right">
              <p className="text-sm leading-6 text-zinc-200">
                Early partners help shape the MVP and join the first testnet
                pilots.
              </p>
              <div className="mt-6 sm:text-left">
                <PilotForm toEmail="benjaminkoredejesu@gmail.com" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200/70 bg-white">
        <div className="mx-auto w-full max-w-6xl px-6 py-10">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} OperantX. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
