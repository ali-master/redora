import type { StateMetadata } from "./state.metadata";

export class MetadataStorage {
  static global: StateMetadata = {
    names: {},
    allow: {},
    uniques: {},
    properties: {},
    primary: {},
    hasOneRelations: {},
  };

  static getGlobal(): StateMetadata {
    return MetadataStorage.global;
  }
}
