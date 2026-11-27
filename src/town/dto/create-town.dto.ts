import { IsInt, IsPositive } from "class-validator"

export class CreateTownDto {
    
    
    name: string

    @IsInt({message: "Nem egész számot adtál meg, te levélpárna"})
    @IsPositive({message: "Pozitív egész szám kell ide, te szopogatos tableta fejű"})
    population: number

    //ennek valós számnak kellene lennie, de most egész szám lesz azt kész... Bocsi....
    @IsInt({message: "Bocsi, én basztam el, ide egész szám fog kelleni"})
    @IsPositive({message: "Minusz terület hogyan csinálsz, matek 1-es"})
    area: number
}
