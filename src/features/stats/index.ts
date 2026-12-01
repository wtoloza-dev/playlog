/**
 * Stats feature – public API.
 * Views: overview, by-game, by-player.
 */

export type { GameSummary, PlayerStats } from "./shared/domain/types";
export type { GameStats } from "./views/by-game/domain/types";
export { GameStatsPage } from "./views/by-game/ui/GameStatsPage";
export { getGameStatsUseCase } from "./views/by-game/useCases/getGameStatsUseCase";
export type { PlayerDetailStats } from "./views/by-player/domain/types";
export { PlayerStatsPage } from "./views/by-player/ui/PlayerStatsPage";
export { getPlayerStatsUseCase } from "./views/by-player/useCases/getPlayerStatsUseCase";
export type { Stats } from "./views/overview/domain/types";
export { StatsPage } from "./views/overview/ui/StatsPage";
export { getStatsUseCase } from "./views/overview/useCases/getStatsUseCase";
