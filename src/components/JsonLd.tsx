import { profile } from "@/data/profile";
import { absoluteUrl, getSiteUrl } from "@/lib/seo";

export function JsonLd() {
  const url = getSiteUrl();
  const image = absoluteUrl("/images/og-cover.png");
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: profile.name,
      jobTitle: profile.role,
      email: profile.email,
      telephone: profile.phone,
      url,
      image,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Guaymallén",
        addressRegion: "Mendoza",
        addressCountry: "AR",
      },
      knowsAbout: [...profile.specialties, ...profile.complementary],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: `${profile.name} | ${profile.role}`,
      url,
      inLanguage: "es-AR",
      publisher: {
        "@type": "Person",
        name: profile.name,
        url,
      },
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
