import { withTimestamp, uppercase } from "./decorators";
import { IMessageService } from "./IMessageService";

export class MessageService implements IMessageService {
  @uppercase
  @withTimestamp
  public send(message: string): void {
    console.log(message);
  }
}