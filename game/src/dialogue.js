import { FIRST_DARTO, SECOND_DARTO } from "./config.js";

export function speak(world, speaker, line) {
  world.dialogue = `${speaker}: ${line}`;
}

export function talkToDarto(world) {
  if (world.dartoRemembers) {
    speak(world, "PAK DARTO", SECOND_DARTO);
    return true;
  }
  if (!world.oil) {
    world.dartoRemembers = false;
    speak(world, "PAK DARTO", FIRST_DARTO);
    return false;
  }
  if (!world.match) {
    world.dartoRemembers = true;
    world.match = true;
    world.stage = Math.max(world.stage, 3);
    speak(world, "PAK DARTO", SECOND_DARTO);
    return true;
  }
  speak(world, "PAK DARTO", SECOND_DARTO);
  return true;
}
