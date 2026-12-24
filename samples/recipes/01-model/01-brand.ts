// @title Branded types
// @note Two ids that are both strings can't be mixed up. The brand exists only in the type.
declare const brand: unique symbol;
type Brand<T, Name extends string> = T & { readonly [brand]: Name };

type UserId = Brand<string, 'UserId'>;
type OrderId = Brand<string, 'OrderId'>;

const userId = (raw: string) => raw as UserId;
declare function getOrder(id: OrderId): void;

getOrder(userId('u_1'));
//! 2345
