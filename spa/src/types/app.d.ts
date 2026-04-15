import { Organization } from "./organizations";

export interface App {
  id?: string;
  cod_integration: string;
  organization: Pick<Organization, "id", "name"> | null;
  organization_user?: { id: string; organization: Pick<Organization, "id", "name"> }[];
}
