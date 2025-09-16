import { MetadataStorage } from '../metadata/metadata.storage';

export function Entity(name: string, options?: {allow: boolean}) {
    return (target: any) => {
        let allow = true;
        if (options !== undefined && options.allow === false) {
            allow = false;
        }
        MetadataStorage.getGlobal().allow[target.name] = allow;
        MetadataStorage.getGlobal().names[target.name] = name;
    };
}
