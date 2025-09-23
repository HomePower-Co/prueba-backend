import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

// Expresión regular para validar nombres de columnas en PostgreSQL
const columnRegex = /^[a-zA-Z_][a-zA-Z0-9_]{0,62}$/;

@ValidatorConstraint({ async: false })
export class IsValidColumnConstraint implements ValidatorConstraintInterface {
  validate(value: string, args: any) {
    const object = args.object; // Referencia al DTO actual
    const allowedColumns = object.constructor.sortyByAllowedColumns || [];

    return columnRegex.test(value) && allowedColumns.includes(value);
  }

  defaultMessage() {
    return 'validation.isValidColumn';
  }
}

// Decorador para usar en los DTOs
export function IsValidColumn(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsValidColumnConstraint,
    });
  };
}
