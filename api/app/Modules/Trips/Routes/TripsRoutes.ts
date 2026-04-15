import Route from "@ioc:Adonis/Core/Route";

Route.group(() => {
  Route.post("trips/uploads/:organization_id", "TripController.uploadTripsByOrganization");
  Route.get("trips/:user_id/:organization_id", "TripController.tripsByUser");
  Route.post("trips/create", "TripController.createRoutes");
  Route.post("trips/teste", "TripController.teste");
})
  .middleware(["auth"])
  .namespace("App/Modules/Trips/Controllers");
