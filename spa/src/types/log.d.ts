export interface IntegrationLogRow {
  id: string;
  urls: string;
  method: string;
  status: string;
  payload: unknown;
  response: unknown;
  created_at: string;
}

export interface LogsListMeta {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  first_page: number;
}

export interface LogsListResponse {
  meta: LogsListMeta;
  data: IntegrationLogRow[];
}
