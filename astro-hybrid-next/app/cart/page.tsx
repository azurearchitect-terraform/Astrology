export const metadata = {
  title: 'Sacred Cart | TattvaSangam',
  description: 'Review your consecrated items before checkout.',
};

import CartPageClient from './client-page';

export default function CartPageWrapper(props: any) {
  return <CartPageClient {...props} />;
}
