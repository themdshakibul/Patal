import { Card, Chip, Separator } from '@heroui/react';

interface Flower {
  name: string;
  meaning: string;
  description: string;
  occasions: string[];
}

interface Color {
  name: string;
  symbolism: string;
  hex: string;
  description: string;
}

const flowers: Flower[] = [
  {
    name: 'Rose',
    meaning: 'Love',
    description: 'The timeless symbol of deep affection and romance. Each color adds a unique nuance to its message.',
    occasions: ['Anniversary', 'Valentine\'s Day', 'Romantic Gesture'],
  },
  {
    name: 'Lily',
    meaning: 'Purity',
    description: 'Elegant and refined, lilies represent innocence and refined beauty. A classic choice for solemn occasions.',
    occasions: ['Sympathy', 'Wedding', 'Graduation'],
  },
  {
    name: 'Sunflower',
    meaning: 'Adoration',
    description: 'Bright and cheerful, sunflowers symbolize loyalty and adoration. They bring warmth to any arrangement.',
    occasions: ['Birthday', 'Get Well', 'Congratulations'],
  },
  {
    name: 'Tulip',
    meaning: 'Perfect Love',
    description: 'A declaration of perfect, deep love. Tulips are associated with elegance and grace throughout history.',
    occasions: ['Romantic Gesture', 'Anniversary', 'Spring Celebration'],
  },
  {
    name: 'Orchid',
    meaning: 'Beauty',
    description: 'Exotic and sophisticated, orchids symbolize rare beauty, strength, and luxury.',
    occasions: ['Luxury Gift', 'Housewarming', 'Appreciation'],
  },
  {
    name: 'Lotus',
    meaning: 'Enlightenment',
    description: 'Sacred in many cultures, the lotus represents spiritual awakening, purity, and rebirth.',
    occasions: ['Meditation Gift', 'Spiritual Occasion', 'New Beginning'],
  },
  {
    name: 'Daisy',
    meaning: 'Innocence',
    description: 'Simple and joyful, daisies represent childlike innocence, cheerfulness, and new beginnings.',
    occasions: ['New Baby', 'Friendship', 'Get Well'],
  },
  {
    name: 'Carnation',
    meaning: 'Fascination',
    description: 'A flower of distinction, carnations express admiration, gratitude, and deep affection.',
    occasions: ['Mother\'s Day', 'Thank You', 'Sympathy'],
  },
  {
    name: 'Peony',
    meaning: 'Prosperity',
    description: 'Lush and abundant, peonies symbolize good fortune, a happy marriage, and prosperity.',
    occasions: ['Wedding', 'Housewarming', 'Congratulations'],
  },
  {
    name: 'Lavender',
    meaning: 'Calm',
    description: 'Known for its soothing fragrance, lavender represents serenity, devotion, and tranquility.',
    occasions: ['Get Well', 'Stress Relief', 'Sympathy'],
  },
];

const colors: Color[] = [
  { name: 'Red', symbolism: 'Love & Passion', hex: 'bg-red-500', description: 'The color of deep emotion — romance, desire, and courage.' },
  { name: 'White', symbolism: 'Purity & Innocence', hex: 'bg-gray-100 border border-gray-300', description: 'Symbolizes reverence, humility, and fresh starts.' },
  { name: 'Yellow', symbolism: 'Friendship & Joy', hex: 'bg-yellow-400', description: 'Warm and uplifting — represents platonic love and happiness.' },
  { name: 'Pink', symbolism: 'Gratitude & Admiration', hex: 'bg-pink-400', description: 'A gentle expression of thanks, appreciation, and sweetness.' },
  { name: 'Purple', symbolism: 'Enchantment & Royalty', hex: 'bg-purple-500', description: 'Conveys majesty, fascination, and love at first sight.' },
  { name: 'Blue', symbolism: 'Mystery & Desire', hex: 'bg-blue-500', description: 'Rare in nature — represents the unattainable and the mysterious.' },
  { name: 'Orange', symbolism: 'Enthusiasm & Energy', hex: 'bg-orange-500', description: 'Bold and vibrant — communicates excitement and passion.' },
  { name: 'Green', symbolism: 'Renewal & Good Fortune', hex: 'bg-green-500', description: 'Represents health, nature, and new beginnings.' },
];

export default function FlowerGuidePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <section className="text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight mb-3">Flower Guide</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Every flower carries a meaning. Choose the perfect bloom to express exactly what you feel.
        </p>
      </section>

      <section className="mb-20">
        <h2 className="text-2xl font-semibold mb-8 flex items-center gap-2">
          Flower Meanings
          <span className="text-sm font-normal text-muted-foreground">— what each bloom says</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {flowers.map((flower) => (
            <Card key={flower.name} className="border shadow-sm">
              <Card.Header className="pb-0 pt-4 px-4 flex-col items-start gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold">{flower.name}</span>
                  <span className="text-sm text-muted-foreground">—</span>
                  <span className="text-sm font-medium text-pink-600">{flower.meaning}</span>
                </div>
              </Card.Header>
              <Card.Content className="pt-2 px-4 pb-4">
                <p className="text-sm text-muted-foreground mb-3">{flower.description}</p>
                <Separator className="my-2" />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {flower.occasions.map((occasion) => (
                    <Chip key={occasion} size="sm" variant="soft" className="text-xs">
                      {occasion}
                    </Chip>
                  ))}
                </div>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-8 flex items-center gap-2">
          Color Symbolism
          <span className="text-sm font-normal text-muted-foreground">— choose the right shade</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {colors.map((color) => (
            <Card key={color.name} className="border shadow-sm overflow-hidden">
              <div className={`h-16 ${color.hex}`} />
              <Card.Content className="pt-3 pb-4">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-lg">{color.name}</h3>
                </div>
                <p className="text-sm font-medium text-pink-600 mb-1">{color.symbolism}</p>
                <p className="text-xs text-muted-foreground">{color.description}</p>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
