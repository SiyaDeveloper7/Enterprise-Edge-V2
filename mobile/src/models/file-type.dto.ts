import { FileTypeEnum } from "../shared/enums/file-type.enum";

export interface FileTypeDto {
    fileType: FileTypeEnum;
    name: string | null;
    uri: string | null;
    document?: string | null;
};
