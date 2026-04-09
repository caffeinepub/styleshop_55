import Types "../types/products-orders";
import AdminTypes "../types/admin";
import List "mo:core/List";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Text "mo:core/Text";
import Char "mo:core/Char";
import Nat32 "mo:core/Nat32";

module {

  // ── Helpers ───────────────────────────────────────────────────────────────────

  /// Simple deterministic hash: XOR-fold all char codes, then format as hex-like text.
  /// Not cryptographically secure, but sufficient for a single-admin password store.
  func hashPassword(password : Text) : Text {
    let salt = "dammys-wardrobe-salt";
    let salted = password # salt;
    var h : Nat = 5381;
    for (c in salted.toIter()) {
      let code = c.toNat32().toNat();
      h := (h * 33 + code) % 4294967296; // keep within 32-bit range
    };
    "hash:" # h.toText();
  };

  /// Generate a simple session token from current time and a counter.
  func generateToken(tokenCounter : { var value : Nat }) : Text {
    tokenCounter.value += 1;
    let t = Time.now();
    "tok-" # tokenCounter.value.toText() # "-" # t.toText();
  };

  // ── Authentication ────────────────────────────────────────────────────────────

  /// Validate the submitted password against the stored hash.
  /// Returns a session token on success.
  public func login(
    adminPasswordHash : { var value : Text },
    sessionTokens : List.List<Text>,
    tokenCounter : { var value : Nat },
    req : AdminTypes.AdminLoginRequest,
  ) : AdminTypes.AdminLoginResult {
    if (adminPasswordHash.value == "") {
      return #err("No admin password has been set.");
    };
    let expected = hashPassword(req.password);
    if (expected == adminPasswordHash.value) {
      let token = generateToken(tokenCounter);
      sessionTokens.add(token);
      #ok({ token });
    } else {
      #err("Invalid password.");
    };
  };

  /// Validate that the given token is an active session.
  public func isAuthenticated(sessionTokens : List.List<Text>, token : Text) : Bool {
    switch (sessionTokens.find(func(t : Text) : Bool { t == token })) {
      case (?_) true;
      case null false;
    };
  };

  /// Invalidate a session token (logout).
  public func logout(sessionTokens : List.List<Text>, token : Text) {
    // Rebuild the list without the matching token
    let remaining = sessionTokens.filter(func(t : Text) : Bool { t != token });
    sessionTokens.clear();
    sessionTokens.append(remaining);
  };

  // ── Admin password ────────────────────────────────────────────────────────────

  /// Set (or change) the admin password. Stores a hash of the password.
  public func setAdminPassword(adminPasswordHash : { var value : Text }, newPassword : Text) {
    adminPasswordHash.value := hashPassword(newPassword);
  };

  /// Returns true when an admin password has been configured.
  public func hasAdminPassword(adminPasswordHash : { var value : Text }) : Bool {
    adminPasswordHash.value != "";
  };

  // ── Product CRUD ──────────────────────────────────────────────────────────────

  /// Create a new product and append it to the products list.
  public func createProduct(
    products : List.List<Types.Product>,
    nextProductId : { var value : Nat },
    req : AdminTypes.CreateProductRequest,
  ) : Types.Product {
    let id = nextProductId.value;
    nextProductId.value += 1;
    let product : Types.Product = {
      id;
      name = req.name;
      description = req.description;
      price = req.price;
      gender = req.gender;
      category = req.category;
      sizes = req.sizes;
      colors = req.colors;
      imageUrl = req.imageUrl;
      inStock = req.inStock;
    };
    products.add(product);
    product;
  };

  /// Update all fields of an existing product by id.
  /// Returns #err if the product is not found.
  public func updateProduct(
    products : List.List<Types.Product>,
    req : AdminTypes.UpdateProductRequest,
  ) : AdminTypes.AdminResult {
    var found = false;
    products.mapInPlace(func(p : Types.Product) : Types.Product {
      if (p.id == req.id) {
        found := true;
        {
          id = req.id;
          name = req.name;
          description = req.description;
          price = req.price;
          gender = req.gender;
          category = req.category;
          sizes = req.sizes;
          colors = req.colors;
          imageUrl = req.imageUrl;
          inStock = req.inStock;
        };
      } else {
        p;
      };
    });
    if (found) { #ok } else { #err("Product not found.") };
  };

  /// Remove a product by id.
  /// Returns #err if the product is not found.
  public func deleteProduct(
    products : List.List<Types.Product>,
    id : Nat,
  ) : AdminTypes.AdminResult {
    let before = products.size();
    let remaining = products.filter(func(p : Types.Product) : Bool { p.id != id });
    let after = remaining.size();
    if (before == after) {
      return #err("Product not found.");
    };
    products.clear();
    products.append(remaining);
    #ok;
  };

  // ── Image storage ─────────────────────────────────────────────────────────────

  /// Store an image blob and return a reference URL path.
  public func uploadImage(
    images : List.List<AdminTypes.ImageEntry>,
    nextImageId : { var value : Nat },
    mimeType : Text,
    data : Blob,
  ) : AdminTypes.UploadImageResult {
    let id = nextImageId.value;
    nextImageId.value += 1;
    let entry : AdminTypes.ImageEntry = { id; mimeType; data };
    images.add(entry);
    #ok({ url = "/api/image/" # id.toText() });
  };

  /// Retrieve a stored image by id.
  public func getImage(
    images : List.List<AdminTypes.ImageEntry>,
    id : Nat,
  ) : ?AdminTypes.ImageEntry {
    images.find(func(img : AdminTypes.ImageEntry) : Bool { img.id == id });
  };
};
