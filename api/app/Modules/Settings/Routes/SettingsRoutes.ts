import Route from "@ioc:Adonis/Core/Route";

Route.where("id", Route.matchers.uuid());

Route.group(() => {
  Route.resource("settings", "SettingsController").apiOnly().middleware({
    store: "acl:c-setting",
    index: "acl:r-setting",
    show: "acl:r-setting",
    update: "acl:u-setting",
    destroy: "acl:d-setting",
  });
})
  .middleware(["auth", "sleep:1000"])
  .namespace("App/Modules/Settings/Controllers");
