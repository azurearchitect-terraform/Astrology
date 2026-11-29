export const metadata = {
  title: 'Sacred Item | TattvaSangam',
  description: 'Consecrated spell or ritual item from TattvaSangam.',
};

import ProductDetailClient from './client-page';

export default function ProductDetailPageWrapper(props: any) {
  return <ProductDetailClient {...props} />;
}
