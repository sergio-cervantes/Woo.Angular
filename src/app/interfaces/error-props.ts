// interfaces/error-props.ts
export interface ErrorProps {
  required: string | ((error: any) => string);
  maxlength: string | ((error: any) => string);
  minlength: string | ((error: any) => string);
  email: string | ((error: any) => string);
  pattern: string | ((error: any) => string);
  min: string | ((error: any) => string);
  max: string | ((error: any) => string);
  [key: string]: string | ((error: any) => string);
}
