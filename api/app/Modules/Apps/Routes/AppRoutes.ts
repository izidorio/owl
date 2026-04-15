import Route from "@ioc:Adonis/Core/Route";

Route.group(() => {
  Route.group(() => {
    Route.resource("apps", "AppController").apiOnly().middleware({
      store: "acl:c-app",
      index: "acl:r-app",
      show: "acl:r-app",
      update: "acl:u-app",
      destroy: "acl:d-app",
    });
  }).middleware(["sleep:1000"]);
})
  .middleware(["auth"])
  .namespace("App/Modules/Apps/Controllers");
