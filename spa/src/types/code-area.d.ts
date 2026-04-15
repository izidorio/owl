import { Organization } from "./organizations";

export interface CodeArea {
  id?: string;
  name: string;
  trip_initial_area_integration_code: string;
  trip_end_area_integration_code: string;
  organization_id: string;
  organization: Pick<Organization, "id", "name"> | null;
}
