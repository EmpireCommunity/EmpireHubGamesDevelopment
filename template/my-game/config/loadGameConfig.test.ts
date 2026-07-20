import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { GameConfigMissingSectionError, GameConfigSectionMismatchError, loadGameConfig } from "./loadGameConfig";

const configDir = path.dirname(fileURLToPath(import.meta.url));
const fixturesDir = path.join(configDir, "__fixtures__");
const realGameIniPath = path.join(configDir, "..", "game.ini");

describe("loadGameConfig", () => {
  it("parses the template's own game.ini into a typed GameConfig", () => {
    const config = loadGameConfig(realGameIniPath);

    expect(config.id).toBe("game-tabletop-my_game-2-2");
    expect(config.min_players).toBe(2);
    expect(config.max_players).toBe(2);
    expect(config.requires_engine).toBe(false);
    expect(config.allow_spectators).toBe(true);
    expect(config.dependencies_shared_modules).toEqual(["core-sdk"]);
    expect(config.dependencies_external_libraries).toEqual(["react@18.3.1", "react-dom@18.3.1"]);
    expect(config.assets_required).toEqual([]);
  });

  it("throws GameConfigSectionMismatchError when id does not match the section name", () => {
    expect(() => loadGameConfig(path.join(fixturesDir, "mismatched-id.ini"))).toThrow(GameConfigSectionMismatchError);
  });

  it("throws GameConfigMissingSectionError when the file has no section", () => {
    expect(() => loadGameConfig(path.join(fixturesDir, "empty.ini"))).toThrow(GameConfigMissingSectionError);
  });
});
