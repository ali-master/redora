import type { PropertyMetadata } from "./property.metadata";
import type { HasOneOptions } from "../interfaces";

export interface EntityMetadata {
  name: string;
  primary: string;
  uniques: string[];
  properties: Record<string, PropertyMetadata>;
  allow: boolean;
  hasOneRelations: Record<string, HasOneOptions>;
}
