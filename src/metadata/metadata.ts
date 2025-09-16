import { MetadataStorage } from "./metadata.storage";
import type { EntityMetadata } from "./entity.metadata";
import type { Type } from "./type";

export class Metadata {
  public getEntityMetadataFromInstance<T>(entity: T): EntityMetadata {
    return this.getEntityMetadata(entity.constructor.name);
  }

  public getEntityMetadataFromType<T>(entityType: Type<T>): EntityMetadata {
    return this.getEntityMetadata(entityType.name);
  }

  public getEntityMetadataFromName(entityName: string): EntityMetadata {
    return this.getEntityMetadata(entityName);
  }

  private getEntityMetadata<T>(entityName: string): EntityMetadata {
    const { names, primary, properties, allow, uniques, hasOneRelations } =
      MetadataStorage.getGlobal();

    if (names[entityName] === undefined) {
      throw new Error(entityName + " is not an entity!");
    }

    if (primary[entityName] === undefined) {
      throw new Error(entityName + " doesn't have a primary key defined!");
    }

    return {
      name: names[entityName],
      primary: primary[entityName],
      uniques: uniques[entityName],
      properties: properties[entityName],
      allow: allow[entityName],
      hasOneRelations: hasOneRelations[entityName],
    };
  }
}
