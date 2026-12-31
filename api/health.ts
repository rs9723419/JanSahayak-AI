interface VercelRes {
  status: (code: number) => VercelRes;
  json: (body: unknown) => void;
}

export default function handler(_req: unknown, res: VercelRes): void {
  res.status(200).json({ status: "ok", schemesCount: 24, portalsCount: 49 });
}
