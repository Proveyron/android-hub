import { Download, Monitor, PackageCheck, ShieldCheck } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const steps = [
  {
    icon: Download,
    title: 'Android: baixe o APK',
    body: 'Escolha um app Android e baixe a build mais recente — ou abra o histórico de versões e pegue uma mais antiga.',
  },
  {
    icon: ShieldCheck,
    title: 'Android: permita esta fonte',
    body: 'O Android pergunta uma vez por navegador ou gerenciador de arquivos antes de instalar um app fora da Play Store.',
  },
  {
    icon: PackageCheck,
    title: 'Android: instale e atualize',
    body: 'Abra o arquivo baixado e confirme. Apps com atualização integrada podem baixar builds mais novas sozinhos.',
  },
  {
    icon: Monitor,
    title: 'Windows: execute o instalador',
    body: 'Baixe o instalador (.exe, .msi ou .zip) e siga o assistente; se for .zip, extraia e rode o .exe. O Windows pode pedir confirmação do SmartScreen.',
  },
];

export function InstallGuide() {
  return (
    <section id="install" className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <SectionHeading
        title="Instalação em poucos passos"
        subtitle="Android por APK assinado; Windows por instalador .exe, .msi ou .zip"
        icon={<PackageCheck size={14} className="text-emerald-400" />}
      />
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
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
        No Android o sistema pode avisar que o APK veio de fora da Play Store; isso é esperado em
        apps instalados manualmente. No Windows, instaladores sem assinatura de código podem
        disparar o aviso do SmartScreen — confira o nome do arquivo e a versão exibidos acima.
      </p>
    </section>
  );
}
