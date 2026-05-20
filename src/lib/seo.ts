export function buildSeoMetadata({
  title,
  description,
  url,
  image,
  twitterHandle = '@printing3d',
}: {
  title: string;
  description: string;
  url?: string;
  image?: string;
  twitterHandle?: string;
}) {
  return {
    title,
    description,
    url,
    image,
    twitterHandle,
  };
}
