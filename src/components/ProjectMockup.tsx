interface ProjectMockupProps {
  projectId: string;
}

export default function ProjectMockup({ projectId }: ProjectMockupProps) {
  if (projectId === 'ee-bt') {
    return (
      <div
        className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/90"
        aria-hidden="true"
      >
        <div className="bg-mono-dots pointer-events-none absolute inset-0 opacity-60" />

        {/* Subtle Monochrome Telemetry & Commerce UI */}
        <div className="relative z-10 flex w-full max-w-[26rem] items-center gap-3.5">
          {/* Desktop Commerce Canvas */}
          <div className="flex-1 rounded-xl border border-zinc-200 bg-white p-3.5 shadow-[0_14px_32px_-16px_rgba(9,9,11,0.18)] transition-transform duration-500 ease-out group-hover:-translate-y-1 dark:border-zinc-800 dark:bg-[#111113]">
            <div className="mb-3 flex items-center justify-between border-b border-zinc-100 pb-2 dark:border-zinc-800/80">
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-zinc-950 dark:bg-zinc-100" />
                <span className="font-mono text-[0.62rem] font-semibold tracking-wider text-zinc-950 uppercase dark:text-zinc-100">
                  EE · 5G &amp; Fibre
                </span>
              </div>
              <span className="rounded-full bg-zinc-950 px-2 py-0.5 font-mono text-[0.55rem] font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950">
                LIVE
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg bg-zinc-100 p-2 dark:bg-zinc-900">
                <div className="h-1.5 w-8 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                <div className="mt-1.5 font-mono text-[0.65rem] font-bold text-zinc-950 dark:text-zinc-100">
                  5G SIM
                </div>
              </div>
              <div className="rounded-lg bg-zinc-100 p-2 dark:bg-zinc-900">
                <div className="h-1.5 w-9 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                <div className="mt-1.5 font-mono text-[0.65rem] font-bold text-zinc-950 dark:text-zinc-100">
                  Fibre
                </div>
              </div>
              <div className="rounded-lg bg-zinc-950 p-2 text-white dark:bg-zinc-100 dark:text-zinc-950">
                <div className="h-1.5 w-7 rounded-full bg-white/40 dark:bg-zinc-950/30" />
                <div className="mt-1.5 font-mono text-[0.65rem] font-bold">99.9%</div>
              </div>
            </div>
            {/* Animated Signal Bars */}
            <div className="mt-3 flex items-end gap-1 pt-0.5">
              {[42, 68, 54, 88, 76, 94, 62, 82].map((height, idx) => (
                <span
                  key={idx}
                  style={{ height: `${Math.round(height * 0.22)}px` }}
                  className="flex-1 rounded-xs bg-zinc-300 transition-colors duration-300 group-hover:bg-zinc-950 dark:bg-zinc-700 dark:group-hover:bg-zinc-100"
                />
              ))}
            </div>
          </div>

          {/* Mobile Flutter Companion Frame */}
          <div className="hidden w-24 shrink-0 rounded-2xl border border-zinc-300 bg-zinc-950 p-2 text-white shadow-lg transition-transform duration-500 ease-out group-hover:translate-y-1 sm:block dark:border-zinc-700 dark:bg-zinc-900">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-zinc-700" />
            <div className="rounded-lg bg-white/10 p-2">
              <div className="font-mono text-[0.5rem] tracking-wider text-zinc-400 uppercase">
                Flutter
              </div>
              <div className="mt-0.5 font-display text-[0.66rem] font-bold">My EE</div>
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-white/25" />
              <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
              <div className="mt-2.5 h-5 rounded-md bg-white text-center font-mono text-[0.52rem] leading-5 font-bold text-zinc-950">
                Upgrade
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'data-governance-pwc') {
    return (
      <div
        className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/90"
        aria-hidden="true"
      >
        <div className="w-full max-w-xs rounded-xl border border-zinc-200 bg-white p-3.5 shadow-sm transition-transform duration-500 ease-out group-hover:-translate-y-1 dark:border-zinc-800 dark:bg-[#111113]">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="font-mono text-[0.6rem] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              PIA · Compliance Queue
            </span>
            <span className="rounded-md bg-zinc-950 px-1.5 py-0.5 font-mono text-[0.54rem] font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950">
              JWT Auth
            </span>
          </div>
          <div className="space-y-1.5">
            {[
              { id: 'PIA-408', state: 'Approved', strong: true },
              { id: 'PIA-412', state: 'Review', strong: false },
              { id: 'CRON-09', state: 'Synced', strong: false },
            ].map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between rounded-lg border border-zinc-100 bg-zinc-50 px-2.5 py-1.5 dark:border-zinc-800/80 dark:bg-zinc-900/70"
              >
                <span className="font-mono text-[0.6rem] font-semibold text-zinc-800 dark:text-zinc-200">
                  {row.id}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[0.52rem] font-medium ${
                    row.strong
                      ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                  }`}
                >
                  {row.state}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'verso-condenast') {
    return (
      <div
        className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/90"
        aria-hidden="true"
      >
        <div className="w-full max-w-xs rounded-xl border border-zinc-200 bg-white p-3.5 shadow-sm transition-transform duration-500 ease-out group-hover:-translate-y-1 dark:border-zinc-800 dark:bg-[#111113]">
          <div className="mb-2.5 flex items-center justify-between border-b border-zinc-100 pb-2 dark:border-zinc-800">
            <span className="font-serif text-sm italic text-zinc-950 dark:text-zinc-50">
              Verso Editorial
            </span>
            <div className="flex gap-1 font-mono text-[0.52rem] text-zinc-500">
              <span className="rounded bg-zinc-950 px-1.5 py-0.5 text-white dark:bg-zinc-100 dark:text-zinc-950">
                UK
              </span>
              <span className="rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-zinc-800">US</span>
              <span className="rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-zinc-800">JP</span>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-7 space-y-1.5 rounded-lg bg-zinc-100 p-2.5 dark:bg-zinc-900">
              <div className="h-2 w-4/5 rounded-full bg-zinc-900 dark:bg-zinc-100" />
              <div className="h-1.5 w-full rounded-full bg-zinc-400 dark:bg-zinc-600" />
              <div className="h-1.5 w-2/3 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            </div>
            <div className="col-span-5 flex flex-col justify-between rounded-lg border border-dashed border-zinc-300 p-2 dark:border-zinc-700">
              <span className="font-mono text-[0.52rem] font-semibold text-zinc-500 uppercase">
                @npm/ui
              </span>
              <span className="font-mono text-[0.56rem] font-bold text-zinc-900 dark:text-zinc-100">
                StencilJS
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'mybt') {
    return (
      <div
        className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/90"
        aria-hidden="true"
      >
        <div className="w-full max-w-xs rounded-xl border border-zinc-200 bg-white p-3.5 shadow-sm transition-transform duration-500 ease-out group-hover:-translate-y-1 dark:border-zinc-800 dark:bg-[#111113]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.6rem] font-semibold tracking-wider text-zinc-500 uppercase">
              MyBT · Account
            </span>
            <span className="font-mono text-[0.58rem] font-bold text-zinc-950 dark:text-zinc-100">
              Active Plan
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-zinc-950 p-2.5 text-white dark:bg-zinc-100 dark:text-zinc-950">
              <div className="font-mono text-[0.52rem] opacity-70">Statement</div>
              <div className="mt-1 font-display text-sm font-bold">Paid · Auto</div>
            </div>
            <div className="rounded-lg bg-zinc-100 p-2.5 dark:bg-zinc-900">
              <div className="font-mono text-[0.52rem] text-zinc-500">Fibre 900</div>
              <div className="mt-1 font-display text-sm font-bold text-zinc-950 dark:text-zinc-100">
                Active
              </div>
            </div>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div className="h-full w-3/4 rounded-full bg-zinc-950 transition-all duration-500 group-hover:w-[88%] dark:bg-zinc-100" />
          </div>
        </div>
      </div>
    );
  }

  // ng-autofix
  return (
    <div
      className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/90"
      aria-hidden="true"
    >
      <div className="w-full max-w-xs rounded-xl border border-zinc-200 bg-white p-3.5 shadow-sm transition-transform duration-500 ease-out group-hover:-translate-y-1 dark:border-zinc-800 dark:bg-[#111113]">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="font-mono text-[0.6rem] font-semibold tracking-wider text-zinc-500 uppercase">
            AutoFix · Tickets
          </span>
          <span className="font-mono text-[0.55rem] text-zinc-500">PrimeNG</span>
        </div>
        <div className="space-y-1.5">
          {[
            { code: 'INC-204', width: 'w-4/5', done: true },
            { code: 'REQ-819', width: 'w-2/3', done: true },
            { code: 'INC-311', width: 'w-1/2', done: false },
          ].map((item) => (
            <div key={item.code} className="flex items-center gap-2">
              <span
                className={`size-2 shrink-0 rounded-full ${
                  item.done
                    ? 'bg-zinc-950 dark:bg-zinc-100'
                    : 'border border-zinc-400 dark:border-zinc-500'
                }`}
              />
              <span className="w-14 shrink-0 font-mono text-[0.58rem] text-zinc-600 dark:text-zinc-400">
                {item.code}
              </span>
              <div className="h-1.5 flex-1 rounded-full bg-zinc-100 dark:bg-zinc-800">
                <div
                  className={`h-full rounded-full bg-zinc-800 dark:bg-zinc-200 ${item.width}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
