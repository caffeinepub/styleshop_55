import Types "../types/products-orders";
import List "mo:core/List";
import Text "mo:core/Text";
import Time "mo:core/Time";

module {
  public type Product = Types.Product;
  public type Order = Types.Order;
  public type Gender = Types.Gender;
  public type Category = Types.Category;

  public func getAllProducts(products : List.List<Product>) : [Product] {
    products.toArray();
  };

  public func getProductsByGender(products : List.List<Product>, gender : Gender) : [Product] {
    products.toArray().filter(func(p : Product) : Bool {
      switch (p.gender, gender) {
        case (#male, #male) true;
        case (#female, #female) true;
        case (#unisex, #unisex) true;
        case _ false;
      };
    });
  };

  public func getProductsByCategory(products : List.List<Product>, category : Category) : [Product] {
    products.toArray().filter(func(p : Product) : Bool {
      switch (p.category, category) {
        case (#clothes, #clothes) true;
        case (#shoes, #shoes) true;
        case (#underwear, #underwear) true;
        case _ false;
      };
    });
  };

  public func getProductsByGenderAndCategory(products : List.List<Product>, gender : Gender, category : Category) : [Product] {
    products.toArray().filter(func(p : Product) : Bool {
      let genderMatch = switch (p.gender, gender) {
        case (#male, #male) true;
        case (#female, #female) true;
        case (#unisex, #unisex) true;
        case _ false;
      };
      let categoryMatch = switch (p.category, category) {
        case (#clothes, #clothes) true;
        case (#shoes, #shoes) true;
        case (#underwear, #underwear) true;
        case _ false;
      };
      genderMatch and categoryMatch;
    });
  };

  public func searchProducts(products : List.List<Product>, term : Text) : [Product] {
    let lower = term.toLower();
    products.toArray().filter(func(p : Product) : Bool {
      p.name.toLower().contains(#text lower) or p.description.toLower().contains(#text lower);
    });
  };

  public func getProduct(products : List.List<Product>, id : Nat) : ?Product {
    products.find(func(p : Product) : Bool { p.id == id });
  };

  public func createOrder(orders : List.List<Order>, nextOrderId : { var value : Nat }, req : Types.CreateOrderRequest) : Types.OrderConfirmation {
    let orderId = nextOrderId.value;
    nextOrderId.value += 1;
    let order : Order = {
      id = orderId;
      items = req.items;
      total = req.total;
      shippingAddress = req.shippingAddress;
      status = #pending;
      timestamp = Time.now();
    };
    orders.add(order);
    {
      orderId;
      estimatedDelivery = "3-5 business days";
    };
  };

  public func getOrder(orders : List.List<Order>, id : Nat) : ?Order {
    orders.find(func(o : Order) : Bool { o.id == id });
  };

  public func updateOrderStatus(orders : List.List<Order>, id : Nat, status : Types.OrderStatus) {
    orders.mapInPlace(func(o : Order) : Order {
      if (o.id == id) { { o with status } } else { o };
    });
  };
};
