import { IsNumber, IsPositive, IsString } from "class-validator"


export class CreatePoiDto {

    @IsString({message:'A név legyen már szöveg.'})
    name:string

    @IsNumber({},{message: 'Legyen az Id szám.'})
    @IsPositive({message: 'Legyen a szám pozítiv.'})
    typeId: number

    @IsNumber({},{message: 'Legyen a széleség szám.'})
    @IsPositive({message: 'Legyen a szám pozítiv.'})
    latitude: number

    @IsNumber({maxDecimalPlaces: 2},{message: 'Legyen a hosszuság szám.'})
    @IsPositive({message: 'Legyen a szám pozítiv.'})
    longitude: number

    @IsNumber({},{message: 'Legyen az Id szám.'})
    @IsPositive({message: 'Legyen a szám pozítiv.'})
    townid: number
}
