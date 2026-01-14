import { GameResponseDto } from "./game-response.dto";
import { CheatResponseDto } from "../../cheats/dto/cheat-response.dto";
export declare class GameWithCheatsResponseDto extends GameResponseDto {
    cheats: CheatResponseDto[];
}
