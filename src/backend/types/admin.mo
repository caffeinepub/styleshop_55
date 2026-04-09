module {
  // Request type for admin login
  public type AdminLoginRequest = {
    password : Text;
  };

  // Result of admin login attempt
  public type AdminLoginResult = {
    #ok : { token : Text };
    #err : Text;
  };

  // Request to create a new product (no id — assigned by backend)
  public type CreateProductRequest = {
    name : Text;
    description : Text;
    price : Nat; // price in cents (kobo)
    gender : { #male; #female; #unisex };
    category : { #clothes; #shoes; #underwear };
    sizes : [Text];
    colors : [Text];
    imageUrl : Text;
    inStock : Bool;
  };

  // Request to update an existing product (id required)
  public type UpdateProductRequest = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    gender : { #male; #female; #unisex };
    category : { #clothes; #shoes; #underwear };
    sizes : [Text];
    colors : [Text];
    imageUrl : Text;
    inStock : Bool;
  };

  // Generic result used for admin mutations
  public type AdminResult = {
    #ok;
    #err : Text;
  };

  // Result for image upload — returns the stored image URL
  public type UploadImageResult = {
    #ok : { url : Text };
    #err : Text;
  };

  // Stored image blob entry
  public type ImageEntry = {
    id : Nat;
    mimeType : Text;
    data : Blob;
  };
};
