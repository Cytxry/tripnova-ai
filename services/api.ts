export async function postJson<TInput, TOutput>(url: string, input: TInput): Promise<TOutput> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });
  const json = await response.json();
  if (!response.ok) throw new Error(json.error ?? "Request failed");
  return json as TOutput;
}
