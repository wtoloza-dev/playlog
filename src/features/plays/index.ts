/**
 * Plays feature – public API (DDD-style: create and list as views).
 */

export type {
	CreatePlayInput,
	Play,
	PlayerResult,
} from "./shared/domain/types";
export { CreatePlayPage } from "./views/create/ui/CreatePlayPage";
export { createPlayUseCase } from "./views/create/useCases/createPlayUseCase";
export { PlayDetailPage } from "./views/detail/ui/PlayDetailPage";
export { getPlayUseCase } from "./views/detail/useCases/getPlayUseCase";
export { ListPlaysPage } from "./views/list/ui/ListPlaysPage";
export { getPlaysUseCase } from "./views/list/useCases/getPlaysUseCase";
