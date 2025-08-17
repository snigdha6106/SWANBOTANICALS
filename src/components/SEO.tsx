import { Helmet } from 'react-helmet-async';
import { getCanonicalUrl, SITE_CONFIG } from '@/config/constants';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description = SITE_CONFIG.SITE_DESCRIPTION,
  keywords,
  path = '',
  image,
  type = 'website',
}) => {
  const fullTitle = title ? `${title} | ${SITE_CONFIG.SITE_NAME}` : `${SITE_CONFIG.SITE_NAME} – Nature's Gentle Touch`;
  const canonicalUrl = getCanonicalUrl(path);
  
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      {image && <meta property="og:image" content={image} />}
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}
    </Helmet>
  );
};

export default SEO;
