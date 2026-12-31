import { SCHEMES } from "./schemes";
import { EXTRA_SCHEMES } from "./extraSchemes";
import type { SchemeData } from "./schemes";

export const ALL_SCHEMES: SchemeData[] = [...SCHEMES, ...EXTRA_SCHEMES];
