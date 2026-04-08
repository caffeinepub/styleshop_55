import Types "../types/products-orders";
import List "mo:core/List";
import Text "mo:core/Text";
import Time "mo:core/Time";

module {
  public type Product = Types.Product;
  public type Order = Types.Order;
  public type Gender = Types.Gender;
  public type Category = Types.Category;

  public func initSampleProducts(products : List.List<Product>, nextId : { var value : Nat }) {
    let samples : [Product] = [
      // Male Clothes
      {
        id = nextId.value;
        name = "Classic Oxford Shirt";
        description = "A timeless button-up Oxford shirt in a relaxed fit. Perfect for smart casual occasions.";
        price = 4999;
        gender = #male;
        category = #clothes;
        sizes = ["S", "M", "L", "XL", "XXL"];
        colors = ["White", "Blue", "Black"];
        imageUrl = "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600";
        inStock = true;
      },
      {
        id = nextId.value + 1;
        name = "Slim Fit Chino Trousers";
        description = "Modern slim fit chinos crafted from stretch cotton blend. Versatile everyday wear.";
        price = 5999;
        gender = #male;
        category = #clothes;
        sizes = ["28", "30", "32", "34", "36"];
        colors = ["Khaki", "Navy", "Olive"];
        imageUrl = "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600";
        inStock = true;
      },
      {
        id = nextId.value + 2;
        name = "Premium Wool Blazer";
        description = "Sophisticated single-breasted blazer in a fine wool blend. Ideal for formal and business settings.";
        price = 14999;
        gender = #male;
        category = #clothes;
        sizes = ["S", "M", "L", "XL"];
        colors = ["Charcoal", "Navy"];
        imageUrl = "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600";
        inStock = true;
      },
      // Female Clothes
      {
        id = nextId.value + 3;
        name = "Floral Wrap Dress";
        description = "Elegant wrap dress with a vibrant floral print. Flattering silhouette for all occasions.";
        price = 6999;
        gender = #female;
        category = #clothes;
        sizes = ["XS", "S", "M", "L", "XL"];
        colors = ["Pink Floral", "Blue Floral"];
        imageUrl = "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600";
        inStock = true;
      },
      {
        id = nextId.value + 4;
        name = "High-Waist Skinny Jeans";
        description = "Flattering high-waist jeans in premium stretch denim. Comfortable fit with a modern look.";
        price = 7499;
        gender = #female;
        category = #clothes;
        sizes = ["24", "26", "28", "30", "32"];
        colors = ["Dark Blue", "Light Blue", "Black"];
        imageUrl = "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600";
        inStock = true;
      },
      {
        id = nextId.value + 5;
        name = "Cashmere Turtleneck Sweater";
        description = "Luxuriously soft cashmere turtleneck. A wardrobe staple for cooler months.";
        price = 11999;
        gender = #female;
        category = #clothes;
        sizes = ["XS", "S", "M", "L"];
        colors = ["Cream", "Camel", "Grey"];
        imageUrl = "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600";
        inStock = true;
      },
      // Male Shoes
      {
        id = nextId.value + 6;
        name = "Leather Derby Shoes";
        description = "Handcrafted full-grain leather derby shoes. Classic lace-up design with a rubber sole.";
        price = 12999;
        gender = #male;
        category = #shoes;
        sizes = ["7", "8", "9", "10", "11", "12"];
        colors = ["Tan", "Dark Brown", "Black"];
        imageUrl = "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600";
        inStock = true;
      },
      {
        id = nextId.value + 7;
        name = "Running Trainers Pro";
        description = "High-performance running trainers with responsive cushioning and breathable mesh upper.";
        price = 8999;
        gender = #male;
        category = #shoes;
        sizes = ["7", "8", "9", "10", "11", "12"];
        colors = ["Black/White", "Blue/Grey", "Red/Black"];
        imageUrl = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600";
        inStock = true;
      },
      {
        id = nextId.value + 8;
        name = "Canvas Sneakers";
        description = "Casual canvas sneakers with a vulcanized rubber sole. Everyday comfort and style.";
        price = 3999;
        gender = #male;
        category = #shoes;
        sizes = ["7", "8", "9", "10", "11"];
        colors = ["White", "Navy", "Red"];
        imageUrl = "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600";
        inStock = true;
      },
      // Female Shoes
      {
        id = nextId.value + 9;
        name = "Block Heel Ankle Boots";
        description = "Chic ankle boots with a comfortable block heel. Faux suede with side zip closure.";
        price = 9999;
        gender = #female;
        category = #shoes;
        sizes = ["5", "6", "7", "8", "9"];
        colors = ["Black", "Camel", "Burgundy"];
        imageUrl = "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600";
        inStock = true;
      },
      {
        id = nextId.value + 10;
        name = "Ballet Flats";
        description = "Elegant pointed-toe ballet flats in soft leather. Comfortable enough for all-day wear.";
        price = 5499;
        gender = #female;
        category = #shoes;
        sizes = ["5", "6", "7", "8", "9"];
        colors = ["Nude", "Black", "Rose Gold"];
        imageUrl = "https://images.unsplash.com/photo-1518049362265-d5b2a6467637?w=600";
        inStock = true;
      },
      {
        id = nextId.value + 11;
        name = "Platform Sneakers";
        description = "Trendy platform sneakers with extra height. Lightweight sole with padded ankle collar.";
        price = 7999;
        gender = #female;
        category = #shoes;
        sizes = ["5", "6", "7", "8"];
        colors = ["White", "Black", "Pastel Pink"];
        imageUrl = "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600";
        inStock = true;
      },
      // Male Underwear
      {
        id = nextId.value + 12;
        name = "Classic Boxers 3-Pack";
        description = "Comfortable 100% cotton classic boxer shorts. Breathable and durable for everyday wear.";
        price = 2999;
        gender = #male;
        category = #underwear;
        sizes = ["S", "M", "L", "XL", "XXL"];
        colors = ["White", "Grey", "Navy"];
        imageUrl = "https://images.unsplash.com/photo-1519235737571-dabb8f704c50?w=600";
        inStock = true;
      },
      {
        id = nextId.value + 13;
        name = "Performance Briefs";
        description = "Moisture-wicking microfiber briefs with a contoured pouch. Ideal for active lifestyles.";
        price = 1999;
        gender = #male;
        category = #underwear;
        sizes = ["S", "M", "L", "XL"];
        colors = ["Black", "White", "Blue"];
        imageUrl = "https://images.unsplash.com/photo-1600717702842-b01f08a04fde?w=600";
        inStock = true;
      },
      {
        id = nextId.value + 14;
        name = "Thermal Long Johns Set";
        description = "Insulating thermal base layer set. Keeps you warm without bulk in cold conditions.";
        price = 4499;
        gender = #male;
        category = #underwear;
        sizes = ["S", "M", "L", "XL", "XXL"];
        colors = ["White", "Grey"];
        imageUrl = "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=600";
        inStock = true;
      },
      // Female Underwear
      {
        id = nextId.value + 15;
        name = "Lace Bralette Set";
        description = "Delicate floral lace bralette paired with matching bikini briefs. Soft and comfortable.";
        price = 3499;
        gender = #female;
        category = #underwear;
        sizes = ["XS", "S", "M", "L", "XL"];
        colors = ["Black", "Nude", "Blush Pink"];
        imageUrl = "https://images.unsplash.com/photo-1512216774571-5f8a4f05fd1b?w=600";
        inStock = true;
      },
      {
        id = nextId.value + 16;
        name = "Full-Cup Support Bra";
        description = "Full-coverage bra with underwired support and adjustable straps. All-day comfort.";
        price = 4999;
        gender = #female;
        category = #underwear;
        sizes = ["32B", "34B", "34C", "36C", "36D", "38D"];
        colors = ["White", "Black", "Beige"];
        imageUrl = "https://images.unsplash.com/photo-1617356245861-6c91a11d1f43?w=600";
        inStock = true;
      },
      {
        id = nextId.value + 17;
        name = "High-Waist Shaping Briefs";
        description = "Smoothing high-waist briefs that offer light support. Seamless microfiber fabric.";
        price = 2499;
        gender = #female;
        category = #underwear;
        sizes = ["XS", "S", "M", "L", "XL"];
        colors = ["Nude", "Black", "Ivory"];
        imageUrl = "https://images.unsplash.com/photo-1594938294132-d1fa7ca0975b?w=600";
        inStock = true;
      },
    ];

    for (product in samples.values()) {
      products.add(product);
    };
    nextId.value := nextId.value + samples.size();
  };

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
