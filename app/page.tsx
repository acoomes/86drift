const products = [
  {
    name: 'Morning Download',
    description: 'A morning brief on world news, markets, and AI.',
    href: 'https://morning-download.com',
    label: 'morning-download.com',
  },
  {
    name: 'Decisionmakerr',
    description: "A dice roller for when you can't decide.",
    href: 'https://decisionmakerr.com',
    label: 'decisionmakerr.com',
  },
  {
    name: 'Paper 86',
    description: 'A 60-second paper drift game.',
    href: 'https://paper86.app',
    label: 'paper86.app',
  },
  {
    name: 'Takeoff',
    description: 'A scenario model of the AI development race.',
    href: 'https://takeoff-lilac.vercel.app',
    label: 'takeoff-lilac.vercel.app',
  },
  {
    name: 'Shelf Control',
    beta: true,
    description: 'A puzzle game about cats and boxes.',
    href: 'https://andrewcoomes.com/shelf-control',
    label: 'andrewcoomes.com/shelf-control',
  },
  {
    name: 'Chock',
    beta: true,
    description: 'Carrier vetting and monitoring for small US freight brokers.',
    href: 'https://chock-acoomes-projects.vercel.app',
    label: 'chock-acoomes-projects.vercel.app',
  },
];

export default function Home() {
  return (
    <div className="max-w-3xl mx-auto px-6">
      <section className="pt-20 pb-16">
        <h1 className="text-4xl font-semibold mb-4 tracking-tight">
          86 Drift
        </h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl leading-relaxed">
          A small studio that builds and runs focused software products.
        </p>
      </section>

      <section aria-labelledby="products-heading" className="py-12 border-t border-neutral-200 dark:border-neutral-800">
        <h2 id="products-heading" className="sr-only">
          Products
        </h2>
        <ul className="space-y-8">
          {products.map((product, index) => (
            <li
              key={product.name}
              className={index > 0 ? 'border-t border-neutral-100 dark:border-neutral-900 pt-8' : undefined}
            >
              {product.beta ? (
                <div className="flex items-baseline gap-3 mb-2">
                  <h3 className="font-medium">{product.name}</h3>
                  <span className="text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Beta</span>
                </div>
              ) : (
                <h3 className="font-medium mb-2">{product.name}</h3>
              )}
              <p className="text-neutral-600 dark:text-neutral-400 mb-2 leading-relaxed">
                {product.description}
              </p>
              <a
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100"
              >
                {product.label}
                <span className="sr-only"> ({product.name}, opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
