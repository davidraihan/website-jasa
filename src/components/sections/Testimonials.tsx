import { testimonials } from '@/content/testimonials';
import { Container } from '@/components/ui/Container';
import { TestimonialCard } from '@/components/cards/TestimonialCard';

export function Testimonials() {
  return (
    <section id="testimoni" aria-labelledby="heading-testimoni" className="border-t border-line bg-mist/40 py-16 sm:py-24">
      <Container>
        <div className="max-w-[65ch]">
          <h2
            id="heading-testimoni"
            className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl"
          >
            Kata klien
          </h2>
          <p className="mt-3 text-lg text-muted">
            Pengalaman pemilik bisnis yang telah mempercayakan pembuatan website mereka.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </Container>
    </section>
  );
}
