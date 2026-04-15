import Route from "@ioc:Adonis/Core/Route";

Route.where("id", Route.matchers.uuid());

Route.group(() => {
  Route.delete("logs/purge", "LogsController.purge").middleware("acl:d-log");

  Route.resource("logs", "LogsController")
    .apiOnly()
    .only(["index", "destroy"])
    .middleware({
      index: "acl:r-log",
      destroy: "acl:d-log",
    });
})
  .middleware(["auth", "sleep:1000"])
  .namespace("App/Modules/Logs/Controllers");
