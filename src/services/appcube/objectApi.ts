import { appcubeRequest } from "./http";

const DATA_BASE = "/u-route/baas/data/v1.0";

export type AppCubeCreateResponse = {
  resCode: string;
  resMsg: string;
  result: Array<{ id: string }>;
};

export async function createRecords(
  objectName: string,
  records: Record<string, unknown>[]
): Promise<string[]> {
  const data = await appcubeRequest<AppCubeCreateResponse>(
    `${DATA_BASE}/bobject/${objectName}`,
    {
      method: "POST",
      body: { records },
    }
  );

  return (data.result ?? []).map((row) => row.id);
}

export async function upsertRecords(
  objectName: string,
  records: Record<string, unknown>[]
): Promise<string[]> {
  const data = await appcubeRequest<AppCubeCreateResponse>(
    `${DATA_BASE}/upsert/${objectName}`,
    {
      method: "POST",
      body: { records },
    }
  );

  return (data.result ?? []).map((row) => row.id);
}

export async function queryByCondition<T = Record<string, unknown>>(
  objectName: string,
  condition: {
    conjunction: "AND" | "OR";
    conditions: Array<{
      field: string;
      operator: "eq" | "ne" | "gt" | "ge" | "lt" | "le" | "like" | "in";
      value: unknown;
    }>;
  }
): Promise<T[]> {
  const data = await appcubeRequest<{
    resCode: string;
    resMsg: string;
    result: T[];
  }>(`${DATA_BASE}/query/${objectName}`, {
    method: "POST",
    body: { condition },
  });

  return data.result ?? [];
}