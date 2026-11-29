import { Download, PackageCheck, ShieldCheck } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const steps = [
  {
    icon: Download,
    title: 'Download the APK',
    body: 'Pick an app and download the latest build — or open its version history and grab an older one.',
  },
  {
    icon: ShieldCheck,
    title: 'Allow this source',
    body: 'Android asks once per browser or file manager before it will install an app from outside the Play Store.',
  },
  {
    icon: PackageCheck,
    title: 'Install and update',
    body: 'Open the downloaded file and confirm. Apps with the built-in updater can pull newer builds themselves.',
  },
];

export function InstallGuide() {
  return (
    <section id="install" className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHeading
        title="Sideloading, in three steps"
        subtitle="No store, no account — just a signed APK on your device"
        icon={<PackageCheck size={14} className="text-emerald-400" />}
      />
      <div className="grid gap-3 md:grid-cols-3">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="relative rounded-2xl border border-white/5 bg-ink-900/50 p-5"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent-cyan/25 bg-accent-cyan/10">
                <step.icon size={16} className="text-accent-cyan" />
              </span>
              <span className="font-mono text-xs text-gray-600">0{index + 1}</span>
            </div>
            <h3 className="mt-4 text-sm font-semibold text-white">{step.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-gray-500">{step.body}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-gray-600">
        Android may warn that the file comes from outside the Play Store. That is expected for
        sideloaded apps; check the package name and version above if you want to be certain.
      </p>
    </section>
  );
}
