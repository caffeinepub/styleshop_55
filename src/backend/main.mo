import Types "types/products-orders";
import AdminTypes "types/admin";
import ProductsOrdersLib "lib/products-orders";
import AdminLib "lib/admin";
import ProductsOrdersApi "mixins/products-orders-api";
import AdminApi "mixins/admin-api";
import List "mo:core/List";

actor {
  let products = List.empty<Types.Product>();
  let orders = List.empty<Types.Order>();
  let nextProductId = { var value : Nat = 0 };
  let nextOrderId = { var value : Nat = 0 };

  // Admin state
  let adminPasswordHash = { var value : Text = "" };
  let sessionTokens = List.empty<Text>();
  let tokenCounter = { var value : Nat = 0 };
  let images = List.empty<AdminTypes.ImageEntry>();
  let nextImageId = { var value : Nat = 0 };

  // Initialise sample products on first load
  ProductsOrdersLib.initSampleProducts(products, nextProductId);

  // Set default admin password to "admin123" if not yet configured
  if (not AdminLib.hasAdminPassword(adminPasswordHash)) {
    AdminLib.setAdminPassword(adminPasswordHash, "admin123");
  };

  include ProductsOrdersApi(products, orders, nextProductId, nextOrderId);
  include AdminApi(products, nextProductId, adminPasswordHash, sessionTokens, tokenCounter, images, nextImageId);
};
