import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { SupportingDocumentEnum } from "src/shared/enums/supporting-document.enum";

export class GetSupportingDocumentDto {

  @AutoMap()
  @ApiProperty()
  id: string;

  @AutoMap()
  @ApiProperty()
  name: string|SupportingDocumentEnum;


  @AutoMap()
  @ApiProperty()
  indigentId: string;

  @AutoMap()
  @ApiProperty()
  url: string;
};
