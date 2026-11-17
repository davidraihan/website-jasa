import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';

interface CtaBannerAction {
  label: string;
  href: string;
  external?: boolean;
}

interface CtaBannerProps {
  title: string;
  description: string;
  primary: CtaBannerAction;
  secondary?: CtaBannerAction;
  id?: string;
}

export function CtaBanner({
  title,
  description,
  primary,
  secondary,
  id = 'cta-banner',
}: CtaBannerProps) {
  return (
    <section id={id} aria-labelledby="heading-cta-banner" className="py-16 sm:py-24">
      <Container>
        <div className="rounded-panel border-2 border-ink bg-ink p-8 text-paper on-ink sm:p-12 lg:p-16">
          <div className="max-w-[65ch]">
            <h2
              id="heading-cta-banner"
              className="font-display text-3xl font-bold leading-tight tracking-tight text-paper sm:text-4xl lg:text-5xl"
            >
              {title}
            </h2>
            <p className="mt-4 text-lg leading-8 text-paper/80">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink
                href={primary.href}
                variant="primary"
                size="lg"
                external={primary.external}
              >
                {primary.label}
              </ButtonLink>
              {secondary && (
                <ButtonLink
                  href={secondary.href}
                  variant="onDark"
                  size="lg"
                  external={secondary.external}
                >
                  {secondary.label}
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
