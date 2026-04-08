import Types "../types/products-orders";
import ProductsOrdersLib "../lib/products-orders";
import List "mo:core/List";

mixin (
  products : List.List<Types.Product>,
  orders : List.List<Types.Order>,
  nextProductId : { var value : Nat },
  nextOrderId : { var value : Nat }
) {

  // ── Product queries ──────────────────────────────────────────────────────────

  public query func getProducts() : async [Types.Product] {
    ProductsOrdersLib.getAllProducts(products);
  };

  public query func getProductsByGender(gender : Types.Gender) : async [Types.Product] {
    ProductsOrdersLib.getProductsByGender(products, gender);
  };

  public query func getProductsByCategory(category : Types.Category) : async [Types.Product] {
    ProductsOrdersLib.getProductsByCategory(products, category);
  };

  public query func getProductsByGenderAndCategory(gender : Types.Gender, category : Types.Category) : async [Types.Product] {
    ProductsOrdersLib.getProductsByGenderAndCategory(products, gender, category);
  };

  public query func searchProducts(term : Text) : async [Types.Product] {
    ProductsOrdersLib.searchProducts(products, term);
  };

  public query func getProduct(id : Nat) : async ?Types.Product {
    ProductsOrdersLib.getProduct(products, id);
  };

  // ── Order management ─────────────────────────────────────────────────────────

  public shared func createOrder(req : Types.CreateOrderRequest) : async Types.OrderConfirmation {
    ProductsOrdersLib.createOrder(orders, nextOrderId, req);
  };

  public query func getOrder(id : Nat) : async ?Types.Order {
    ProductsOrdersLib.getOrder(orders, id);
  };

};
