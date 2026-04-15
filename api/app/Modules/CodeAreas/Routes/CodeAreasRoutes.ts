import Route from "@ioc:Adonis/Core/Route";

Route.where("id", Route.matchers.uuid());

Route.group(() => {
  Route.get("code-areas/:organization_id", "CodeAreasController.codeAreasByOrganization");
  Route.resource("code-areas", "CodeAreasController").apiOnly().middleware({
    store: "acl:c-code-area",
    index: "acl:r-code-area",
    show: "acl:r-code-area",
    update: "acl:u-code-area",
    destroy: "acl:d-code-area",
  });
})
  .middleware(["auth", "sleep:1000"])
  .namespace("App/Modules/CodeAreas/Controllers");
