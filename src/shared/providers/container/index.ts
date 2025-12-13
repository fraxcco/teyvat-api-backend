import { container } from "tsyringe";
import { AuthService } from "../../../modules/auth/auth.service";
import { CharacterService } from "../../../modules/characters/character.service";
import { ArtifactService } from "../../../modules/artifacts/artifact.service";
import { CoreController } from "../../../modules/core/core.controller";

container.registerSingleton("AuthService", AuthService);
container.registerSingleton("CharacterService", CharacterService);
container.registerSingleton("ArtifactService", ArtifactService);
container.registerSingleton("CoreController", CoreController);

export { container };