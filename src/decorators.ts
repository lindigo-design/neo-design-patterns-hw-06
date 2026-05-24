// Декоратор додає дату і час на початок повідомлення
export function withTimestamp(
  originalMethod: (this: any, message: string) => void,
  context: ClassMethodDecoratorContext
) {
  return function (this: any, message: string): void {
    const timestamp = new Date()
      .toISOString()
      .replace("T", " ")
      .substring(0, 19);

    const messageWithTimestamp = `[${timestamp}] ${message}`;

    originalMethod.call(this, messageWithTimestamp);
  };
}

// Декоратор перетворює повідомлення на великі літери
export function uppercase(
  originalMethod: (this: any, message: string) => void,
  context: ClassMethodDecoratorContext
) {
  return function (this: any, message: string): void {
    const uppercasedMessage = message.toUpperCase();

    originalMethod.call(this, uppercasedMessage);
  };
}