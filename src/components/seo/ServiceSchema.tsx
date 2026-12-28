const SITE_URL = 'https://sunitacargopackersmovers.com';

interface ServiceSchemaProps {
  name: string;
  description: string;
  url: string;
  areaServed?: string;
  serviceType?: string;
}

export default function ServiceSchema({
  name,
  description,
  url,
  areaServed = 'Nagpur, Maharashtra, India',
  serviceType,
}: ServiceSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType: serviceType || name,
    url: url.startsWith('http') ? url : `${SITE_URL}${url}`,
    provider: {
      '@type': 'MovingCompany',
      '@id': `${SITE_URL}/#business`,
      name: 'Sunita Cargo Packers Movers',
      telephone: '+917387661300',
    },
    areaServed: {
      '@type': 'Place',
      name: areaServed,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
