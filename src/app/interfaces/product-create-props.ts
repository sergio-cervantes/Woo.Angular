export interface ProductCreateProps {
  name: string,
  description: string,
  qty: number,
  whenCreated: Date | null,
  whenModified: Date | null
}
