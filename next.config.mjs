/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Export static pentru Next.js 14+

  images: {
    unoptimized: true, // Dezactivează optimizarea imaginilor la export static
  },

  webpack(config) {
    // Găsește regula existentă pentru SVG-uri
    const fileLoaderRule = config.module.rules.find((rule) =>
      rule.test?.test?.('.svg')
    );

    config.module.rules.push(
      // Regula pentru importuri SVG cu ?url
      {
        ...fileLoaderRule,
        test: /\.svg$/i,
        resourceQuery: /url/, // *.svg?url
      },
      // Regula pentru convertirea SVG-urilor în componente React
      {
        test: /\.svg$/i,
        issuer: fileLoaderRule.issuer,
        resourceQuery: { not: [...fileLoaderRule.resourceQuery.not, /url/] },
        use: ['@svgr/webpack'],
      }
    );

    // Exclude SVG-urile din regula originală pentru fișiere
    fileLoaderRule.exclude = /\.svg$/i;

    return config;
  },
};

export default nextConfig;
