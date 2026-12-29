// Search engines can understand the studio and its official channel links.
(() => {
  const home = 'https://ay-allfun-studio.vercel.app/';
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${home}#organization`,
      name: 'AY ALLFUN STUDIO',
      alternateName: ['AY ALLFUN', 'Allfun Studio'],
      url: home,
      logo: `${home}img/mark.png`,
      sameAs: [
        'https://www.youtube.com/@AYALLFUNSTUDIO',
        'https://www.youtube.com/@AYALLFUN',
        'https://www.youtube.com/@dalchini-foodchannel280'
      ]
    },
    {
      '@type': 'WebSite',
      '@id': `${home}#website`,
      name: 'AY ALLFUN STUDIO',
      alternateName: ['AY ALLFUN', 'Allfun Studio'],
      url: home,
      publisher: { '@id': `${home}#organization` },
      inLanguage: ['en', 'hi']
    }
  ];
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  document.head.append(script);
})();
