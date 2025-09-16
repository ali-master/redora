import type { PropertyMetadata } from "./property.metadata";
import type { HasOneOptions } from "../interfaces";

export interface StateMetadata {
  names: Record<string, string>;
  allow: Record<string, boolean>;
  uniques: Record<string, string[]>;
  properties: Record<string, Record<string, PropertyMetadata>>;
  primary: Record<string, string>;
  hasOneRelations: Record<string, Record<string, HasOneOptions>>;
}
