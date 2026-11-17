import { Container } from './Container';

interface PageHeaderProps {
  title: string;
  description: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="border-b border-line bg-mist/30 pt-12 pb-8 sm:pt-16 sm:pb-12">
      <Container>
        <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-[60ch] text-lg leading-8 text-muted">
          {description}
        </p>
      </Container>
    </div>
  );
}
