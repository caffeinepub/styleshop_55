import Types "types/products-orders";
import ProductsOrdersLib "lib/products-orders";
import ProductsOrdersApi "mixins/products-orders-api";
import List "mo:core/List";

actor {
  let products = List.empty<Types.Product>();
  let orders = List.empty<Types.Order>();
  let nextProductId = { var value : Nat = 0 };
  let nextOrderId = { var value : Nat = 0 };

  // Initialise sample products on first load
  ProductsOrdersLib.initSampleProducts(products, nextProductId);

  include ProductsOrdersApi(products, orders, nextProductId, nextOrderId);
};
