import { notFound } from 'next/navigation';
import site from '../../content/index.js';

const services = [
  ['Electrical Panel Upgrades', '/electrical-upgrades/', 'Upgrade your panel to support modern electrical loads.'],
  ['Electrical Repairs', '/electrical-repairs/', 'Get help with outlets, breakers, wiring, and other electrical problems.'],
  ['EV Charger Installation', '/ev-charger-installation/', 'Install a dedicated charging station for your electric vehicle.'],
  ['Lighting Installation', '/lighting-installation-upgrades/', 'Add or upgrade interior and exterior lighting.'],
  ['Residential Electrical', '/residential-electrical-services/', 'Electrical installation, repair, and upgrades for your home.'],
  ['Commercial Electrical', '/commercial-electrical-services/', 'Electrical services for businesses and commercial properties.'],
  ['Emergency Electrical', '/emergency-electrical-services/', 'Get in touch about urgent electrical problems.'],
  ['Generator Installation', '/generator-installation-hookups/', 'Add backup power with professional generator hookups.'],
  ['House Rewiring', '/house-rewiring/', 'Replace outdated wiring, including knob-and-tube systems.'],
  ['Smart Home Wiring', '/smart-home-automation-wiring/', 'Wire your property for connected devices and automation.'],
  ['Electrical Installation', '/electrical-installations/', 'Plan electrical work for new builds, renovations, and equipment.'],
  ['Electrical Troubleshooting', '/electrical-repairs-troubleshooting/', 'Find the source of intermittent power and other electrical issues.'],
];
const servicesPage = {
  title: 'Electrical Services | TotalPower Electrical Services LLC',
  heading: 'Electrical services',
  description: 'Explore residential and commercial electrical services in Philadelphia and the surrounding area.',
};

function routeFor(slug) {
  return slug?.length ? '/' + slug.join('/') + '/' : '/';
}

export function generateStaticParams() {
  return [...Object.keys(site.pages), '/services/'].map((path) => ({
    slug: path.split('/').filter(Boolean),
  }));
}

export async function generateMetadata({ params }) {
  const route = routeFor((await params).slug);
  const page = route === '/services/' ? servicesPage : site.pages[route];
  if (page) return { title: page.title, description: page.description };
}

function ServiceCards({ items }) {
  return <div className="cards">{items.map(([name, href, description]) => (
    <a className="card" href={href} key={href}>
      <strong>{name}</strong>
      <p>{description}</p>
      <span aria-hidden="true">→</span>
    </a>
  ))}</div>;
}

export default async function Page({ params }) {
  const route = routeFor((await params).slug);
  const home = route === '/';
  const serviceIndex = route === '/services/';
  const contact = route === '/contact/';
  const page = serviceIndex ? servicesPage : site.pages[route];
  if (!page) notFound();

  return (
    <main id="main">
      <section className={home ? 'hero home' : 'hero'}
        style={home && site.hero ? { '--hero-photo': 'url(' + site.hero + ')' } : undefined}>
        <div className="wrap hero-inner">
          {home && <p className="eyebrow">Philadelphia, PA and surrounding areas</p>}
          <h1>{page.heading}</h1>
          {home && <>
            <p className="intro">Electrical repairs, installations, and upgrades for residential and commercial properties.</p>
            <div className="actions">
              <a className="button" href="/contact/">Request service</a>
              <a className="button outline" href="tel:+12673128232">Call 267-312-8232</a>
            </div>
          </>}
        </div>
      </section>
      {(home || serviceIndex) && <section className="wrap service-list">
        {home ? <h2>Electrical services</h2> : <p>{servicesPage.description}</p>}
        <ServiceCards items={home ? services.slice(0, 6) : services} />
        {home && <a className="more" href="/services/">View all electrical services →</a>}
      </section>}
      {contact && <section className="wrap contact">
        <h2>Request electrical service</h2>
        <p>Tell us where you’re located, what you need help with, and how to reach you.</p>
        <div className="actions">
          <a className="button" href="mailto:TotalPowerPA@gmail.com?subject=Electrical%20service%20request">Email your request</a>
          <a className="button secondary" href="tel:+12673128232">Call 267-312-8232</a>
        </div>
      </section>}
      {page.html && <article className="wrap content" dangerouslySetInnerHTML={{ __html: page.html }} />}
      {!contact && <section className="wrap bottom">
        <h2>Need an electrician?</h2>
        <a className="button" href="/contact/">Request service</a>
      </section>}
    </main>
  );
}
