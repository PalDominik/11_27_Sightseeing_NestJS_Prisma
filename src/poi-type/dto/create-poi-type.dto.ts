import { IsString } from "class-validator";

export class CreatePoiTypeDto {
    @IsString({message: 'Szöveg legyen már a tipus, he'})
    type : string
}
