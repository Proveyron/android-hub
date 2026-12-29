import { Download, PackageCheck, ShieldCheck } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const steps = [
  {
    icon: Download,
    title: 'Baixe o APK',
    body: 'Escolha um app e baixe a build mais recente — ou abra o histórico de versões e pegue uma mais antiga.',
  },
  {
    icon: ShieldCheck,
    title: 'Permita esta fonte',
    body: 'O Android pergunta uma vez por navegador ou gerenciador de arquivos antes de instalar um app fora da Play Store.',
  },
  {
    icon: PackageCheck,
    title: 'Instale e atualize',
    body: 'Abra o arquivo baixado e confirme. Apps com atualização integrada podem baixar builds mais novas sozinhos.',
  },
];

export function InstallGuide() {
  return (
    <section id="install" className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHeading
        title="Instalação em três passos"
        subtitle="Sem loja, sem conta — só um APK assinado no seu aparelho"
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
        O Android pode avisar que o arquivo veio de fora da Play Store. Isso é esperado em apps
        instalados por APK; confira o nome do pacote e a versão acima se quiser ter certeza.
      </p>
    </section>
  );
}
