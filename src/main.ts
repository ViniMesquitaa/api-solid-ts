import { ApiExpress } from "./api/express/api.express";
import { ProductController } from "./api/express/controller/product.controller";

function main() {
  const api = ApiExpress.build();

  const controller = ProductController.build();

  api.addGetRoute("/products", controller.list);
  api.addPostRoute("/products/:id/buy", controller.buy);
  api.addPostRoute("/products/:id/sell", controller.sell);
  api.addPostRoute("/products/create", controller.create);

  api.start(8000);
}

main();
