// @title Describing plain JavaScript
// @note `declare` describes something that exists elsewhere. In a `.d.ts` file, use it for untyped packages and assets.
declare const BUILD_ID: string;        // a global

declare function gtag(
  command: 'event',
  name: string
): void;

declare namespace Shop {               // a global object
  const currency: string;
  function formatMoney(cents: number): string;
}

gtag('event', `${BUILD_ID}:${Shop.currency}`);
