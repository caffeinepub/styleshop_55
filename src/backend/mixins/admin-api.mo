import Types "../types/products-orders";
import AdminTypes "../types/admin";
import AdminLib "../lib/admin";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

mixin (
  products : List.List<Types.Product>,
  nextProductId : { var value : Nat },
  adminPasswordHash : { var value : Text },
  sessionTokens : List.List<Text>,
  tokenCounter : { var value : Nat },
  images : Map.Map<Nat, Blob>,
  nextImageId : { var value : Nat },
  imageTypes : Map.Map<Nat, Text>,
) {

  // ── Admin authentication ──────────────────────────────────────────────────────

  /// Login with the admin password. Returns a session token on success.
  public shared func adminLogin(req : AdminTypes.AdminLoginRequest) : async AdminTypes.AdminLoginResult {
    AdminLib.login(adminPasswordHash, sessionTokens, tokenCounter, req);
  };

  /// Logout and invalidate the current session token.
  public shared func adminLogout(token : Text) : async () {
    AdminLib.logout(sessionTokens, token);
  };

  /// Set the admin password.
  /// If no password is set yet, this is the first-time setup (no token required).
  /// If a password is already set, a valid session token is required.
  public shared func setAdminPassword(token : Text, newPassword : Text) : async AdminTypes.AdminResult {
    if (AdminLib.hasAdminPassword(adminPasswordHash)) {
      if (not AdminLib.isAuthenticated(sessionTokens, token)) {
        return #err("Unauthorized.");
      };
    };
    AdminLib.setAdminPassword(adminPasswordHash, newPassword);
    #ok;
  };

  /// Returns true when the admin password has been configured.
  public query func hasAdminPassword() : async Bool {
    AdminLib.hasAdminPassword(adminPasswordHash);
  };

  // ── Product management ────────────────────────────────────────────────────────

  /// Create a new product. Requires a valid session token.
  public shared func adminCreateProduct(token : Text, req : AdminTypes.CreateProductRequest) : async Types.Product {
    if (not AdminLib.isAuthenticated(sessionTokens, token)) {
      Runtime.trap("Unauthorized.");
    };
    AdminLib.createProduct(products, nextProductId, req);
  };

  /// Update an existing product. Requires a valid session token.
  public shared func adminUpdateProduct(token : Text, req : AdminTypes.UpdateProductRequest) : async AdminTypes.AdminResult {
    if (not AdminLib.isAuthenticated(sessionTokens, token)) {
      return #err("Unauthorized.");
    };
    AdminLib.updateProduct(products, req);
  };

  /// Delete a product by id. Requires a valid session token.
  public shared func adminDeleteProduct(token : Text, id : Nat) : async AdminTypes.AdminResult {
    if (not AdminLib.isAuthenticated(sessionTokens, token)) {
      return #err("Unauthorized.");
    };
    AdminLib.deleteProduct(products, id);
  };

  /// Delete ALL products from the store. Requires a valid session token.
  public shared func adminDeleteAllProducts(token : Text) : async AdminTypes.AdminResult {
    if (not AdminLib.isAuthenticated(sessionTokens, token)) {
      return #err("Unauthorized.");
    };
    AdminLib.deleteAllProducts(products);
  };

  /// List all products (admin view — same as public but behind token check).
  public query func adminGetProducts(token : Text) : async [Types.Product] {
    if (not AdminLib.isAuthenticated(sessionTokens, token)) {
      Runtime.trap("Unauthorized.");
    };
    products.toArray();
  };

  /// Upload an image file directly from the admin's device.
  /// Accepts raw file bytes and content type. Returns a URL path for use as imageUrl.
  public shared func adminUploadImage(token : Text, contentType : Text, bytes : Blob) : async AdminTypes.AdminUploadResult {
    if (not AdminLib.isAuthenticated(sessionTokens, token)) {
      return #err("Unauthorized.");
    };
    if (bytes.size() == 0) {
      return #err("Image bytes cannot be empty.");
    };
    if (contentType == "") {
      return #err("Content type cannot be empty.");
    };
    let id = AdminLib.storeImage(images, nextImageId, contentType, imageTypes, bytes);
    #ok({ url = "/images/" # id.toText() });
  };
};
