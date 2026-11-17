import type { ProcessStep } from '@/types';
import { Container } from '@/components/ui/Container';

interface ProcessStepsProps {
  steps: ProcessStep[];
  heading?: string;
  id?: string;
}

export function ProcessSteps({
  steps,
  heading = 'Dari obrolan pertama sampai website online',
  id = 'proses',
}: ProcessStepsProps) {
  return (
    <section id={id} aria-labelledby="heading-proses" className="border-t border-line bg-mist/30 py-16 sm:py-24">
      <Container>
        <div className="max-w-[65ch]">
          <h2
            id="heading-proses"
            className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-3 text-lg text-muted">
            Tahapan kerja terstruktur dengan ruang lingkup dan jadwal yang disepakati bersama.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => {
            const stepNumber = index + 1;
            return (
              <li
                key={step.title}
                className="relative flex flex-col border-t-2 border-blueprint pt-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-blueprint uppercase tracking-wider">
                    Langkah 0{stepNumber}
                  </span>
                  {index < steps.length - 1 && (
                    <span className="hidden font-mono text-xs text-blueprint/40 lg:inline">
                      →
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
