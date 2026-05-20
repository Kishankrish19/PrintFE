import { useEffect } from 'react';

export interface SeoProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  keywords?: string[];
}

export function useSeo({ title, description, image, url, keywords }: SeoProps) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[name="keywords"]')?.setAttribute('content', keywords?.join(', ') ?? '');
    if (image) {
      document.querySelector('meta[property="og:image"]')?.setAttribute('content', image);
    }
    if (url) {
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    }
  }, [title, description, image, url, keywords]);
}
