import Route from "@ioc:Adonis/Core/Route";

Route.group(() => {
  Route.get("organizations/:user_id", "OrganizationController.organizationsByUser");
  Route.resource("organizations", "OrganizationController").apiOnly().middleware({
    store: "acl:c-organization",
    index: "acl:r-organization",
    show: "acl:r-organization",
    update: "acl:u-organization",
    destroy: "acl:d-organization",
  });
})
  .middleware(["auth"])
  .namespace("App/Modules/Organizations/Controllers");
