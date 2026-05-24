import { withTimestamp, uppercase } from "./decorators";
import { IMessageService } from "./IMessageService";

export class MessageService implements IMessageService {
  // Спочатку повідомлення отримує час, потім увесь текст перетворюється на великі літери
  @withTimestamp
  @uppercase
  public send(message: string): void {
    // Фінальна версія повідомлення виводиться в консоль
    console.log(message);
  }
}