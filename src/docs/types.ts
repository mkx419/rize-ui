export interface PropRow {
  name: string;
  /** サブコンポーネント固有の Prop である場合のコンポーネント名（例: FieldLabel） */
  component?: string;
  type: string;
  required?: boolean;
  default?: string;
  description: string;
}
