import Types "types/products-orders";
import AdminLib "lib/admin";
import ProductsOrdersApi "mixins/products-orders-api";
import AdminApi "mixins/admin-api";

import List "mo:core/List";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Text "mo:core/Text";

actor {
  let products = List.empty<Types.Product>();
  let orders = List.empty<Types.Order>();
  let nextProductId = { var value : Nat = 0 };
  let nextOrderId = { var value : Nat = 0 };

  // Admin state
  let adminPasswordHash = { var value : Text = "" };
  let sessionTokens = List.empty<Text>();
  let tokenCounter = { var value : Nat = 0 };

  // Image storage state
  let images = Map.empty<Nat, Blob>();
  let nextImageId = { var value : Nat = 0 };
  let imageTypes = Map.empty<Nat, Text>();

  // Set default admin password to "admin123" if not yet configured
  if (not AdminLib.hasAdminPassword(adminPasswordHash)) {
    AdminLib.setAdminPassword(adminPasswordHash, "admin123");
  };

  include ProductsOrdersApi(products, orders, nextProductId, nextOrderId);
  include AdminApi(products, nextProductId, adminPasswordHash, sessionTokens, tokenCounter, images, nextImageId, imageTypes);

  // ── HTTP request handler — serves stored images at /images/<id> ───────────────

  type HttpRequest = {
    method : Text;
    url : Text;
    headers : [(Text, Text)];
    body : Blob;
  };

  type HttpResponse = {
    status_code : Nat16;
    headers : [(Text, Text)];
    body : Blob;
  };

  public query func http_request(req : HttpRequest) : async HttpResponse {
    let path = req.url;
    // Strip query string if present
    let cleanPath = switch (path.split(#char '?').next()) {
      case (?p) p;
      case null path;
    };

    if (cleanPath.startsWith(#text "/images/")) {
      let idText = cleanPath.stripStart(#text "/images/");
      switch (idText) {
        case (?idStr) {
              switch (Nat.fromText(idStr)) {
            case (?id) {
              switch (images.get(id)) {
                case (?blob) {
                  let ct = switch (imageTypes.get(id)) {
                    case (?t) t;
                    case null "application/octet-stream";
                  };
                  {
                    status_code = 200;
                    headers = [
                      ("Content-Type", ct),
                      ("Cache-Control", "public, max-age=31536000"),
                    ];
                    body = blob;
                  };
                };
                case null {
                  {
                    status_code = 404;
                    headers = [("Content-Type", "text/plain")];
                    body = "Image not found".encodeUtf8();
                  };
                };
              };
            };
            case null {
              {
                status_code = 400;
                headers = [("Content-Type", "text/plain")];
                body = "Invalid image id".encodeUtf8();
              };
            };
          };
        };
        case null {
          {
            status_code = 400;
            headers = [("Content-Type", "text/plain")];
            body = "Invalid image path".encodeUtf8();
          };
        };
      };
    } else {
      {
        status_code = 404;
        headers = [("Content-Type", "text/plain")];
        body = "Not found".encodeUtf8();
      };
    };
  };
};
