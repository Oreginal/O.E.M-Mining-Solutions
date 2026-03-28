import Client from 'shopify-buy';

// Placeholder credentials - User should replace these in .env
const SHOP_DOMAIN = 'oem-mining-solution.myshopify.com';
const STOREFRONT_ACCESS_TOKEN = 'your-storefront-access-token';

export const shopifyClient = Client.buildClient({
  domain: SHOP_DOMAIN,
  storefrontAccessToken: STOREFRONT_ACCESS_TOKEN,
});

// Mock product data for development if Shopify is not connected
export const MOCK_PRODUCT = {
  id: 'gid://shopify/Product/123456789',
  title: 'Nexpand',
  description: 'High-performance mining blasting chemical product designed for precision and safety in industrial mining operations.',
  vendor: 'O.E.M Mining Solutions Pty Ltd',
  productType: 'Mining Chemical',
  variants: [
    {
      id: 'gid://shopify/ProductVariant/987654321',
      price: {
        amount: '2500.00',
        currencyCode: 'ZAR',
      },
      title: 'Standard Bulk',
    }
  ],
  images: [
    {
      src: 'https://picsum.photos/seed/mining-chemical/800/600',
      altText: 'Nexpand Mining Chemical',
    }
  ],
};
