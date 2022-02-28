import { Schema, Context, type, MapSchema } from "@colyseus/schema";

export class Player extends Schema {
  @type("string")
  name: string;

  @type("boolean")
  isHost: boolean;

  @type("boolean")
  isConnected: boolean = true;

  @type("number")
  point: number = 0;

  @type(["number"])
  cards: number[] = [];

  @type("number")
  pickedCard: number;

  @type("number")
  votedCard: number;
}

export class MyRoomState extends Schema {
  @type("string")
  state: string = "pending"; // pending / telling / picking / voting / ending

  @type({ map: Player })
  players = new MapSchema<Player>();

  @type("string")
  tellerPlayer: string;

  @type("string")
  tellerStory: string;

  @type(["number"])
  objectIndexes: number[] = [];
}
