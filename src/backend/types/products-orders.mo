module {
  public type Gender = { #male; #female; #unisex };
  public type Category = { #clothes; #shoes; #underwear };
  public type OrderStatus = { #pending; #confirmed; #shipped; #delivered; #cancelled };

  public type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat; // price in cents
    gender : Gender;
    category : Category;
    sizes : [Text];
    colors : [Text];
    imageUrl : Text;
    inStock : Bool;
  };

  public type OrderItem = {
    productId : Nat;
    quantity : Nat;
    priceAtPurchase : Nat; // price in cents at time of order
  };

  public type ShippingAddress = {
    fullName : Text;
    addressLine1 : Text;
    addressLine2 : Text;
    city : Text;
    state : Text;
    postalCode : Text;
    country : Text;
  };

  public type Order = {
    id : Nat;
    items : [OrderItem];
    total : Nat; // total in cents
    shippingAddress : ShippingAddress;
    status : OrderStatus;
    timestamp : Int;
  };

  public type CreateOrderRequest = {
    items : [OrderItem];
    total : Nat;
    shippingAddress : ShippingAddress;
  };

  public type OrderConfirmation = {
    orderId : Nat;
    estimatedDelivery : Text;
  };
};
