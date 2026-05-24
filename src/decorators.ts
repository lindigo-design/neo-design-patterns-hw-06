// Додає до повідомлення дату і час
export function withTimestamp(
  originalMethod: (message: string) => void,
  context: ClassMethodDecoratorContext
) {
  return function (this: unknown, message: string): void {
    const timestamp = new Date()
      .toISOString()
      .replace("T", " ")
      .substring(0, 19);

    const messageWithTimestamp = `[${timestamp}] ${message}`;

    originalMethod.call(this, messageWithTimestamp);
  };
}

// Перетворює повідомлення на великі літери
export function uppercase(
  originalMethod: (message: string) => void,
  context: ClassMethodDecoratorContext
) {
  return function (this: unknown, message: string): void {
    const uppercasedMessage = message.toUpperCase();

    originalMethod.call(this, uppercasedMessage);
  };
}