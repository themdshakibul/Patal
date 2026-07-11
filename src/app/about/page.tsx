import { Card } from '@heroui/react';

const values = [
  { title: 'Thoughtful Gifting', description: 'We believe every bouquet should carry intention. From bloom selection to wrapping, every detail matters.' },
  { title: 'Fresh & Local', description: 'We source from local growers and import only the finest, ensuring every stem is at its peak when it reaches you.' },
  { title: 'On-Time, Every Time', description: 'Whether same-day or scheduled weeks ahead, we deliver when we say we will.' },
  { title: 'Sustainability', description: 'We minimize waste with eco-friendly packaging and partner with farms that practice responsible floriculture.' },
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <section className="mb-16 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Our Story</h1>
        <div className="prose prose-gray dark:prose-invert max-w-none text-left">
          <p className="text-lg leading-relaxed mb-4">
            Petal & Note was born from a simple idea: <strong className="font-semibold">being busy shouldn&apos;t mean being thoughtless</strong>.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            In 2020, our founder Shakib missed a close friend&apos;s birthday. Not because he didn&apos;t care — but because
            life got in the way. A quick apology felt hollow. He wanted to send flowers, but by the time he found a
            shop, picked an arrangement, and arranged delivery, the moment had passed.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            That frustration became the seed of Petal & Note. We set out to build a platform where sending a
            meaningful gift takes seconds, not hours. A place where you can build a custom bouquet, add a personal
            note, and schedule delivery — all in one seamless experience.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Today, we serve hundreds of customers across the country, helping them express love, gratitude, sympathy,
            and celebration through carefully curated blooms. Every order is handcrafted by our team of florists and
            delivered with the same care we&apos;d give our own family.
          </p>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-8 text-center">Our Mission & Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {values.map((value) => (
            <Card key={value.title} className="border shadow-sm">
              <Card.Content className="p-5">
                <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <section className="text-center">
        <h2 className="text-2xl font-semibold mb-4">Our Approach</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-6">
          We combine technology with artistry. Our online bouquet builder lets you customize every stem, while our
          in-house florists ensure each arrangement is balanced, beautiful, and built to last. Every order is
          tracked from bench to doorstep, so you always know exactly when your gift will arrive.
        </p>
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Whether you&apos;re celebrating a milestone, apologizing, or simply letting someone know you&apos;re thinking of
          them — we help you say it with flowers.
        </p>
      </section>
    </div>
  );
}
