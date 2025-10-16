export interface ProductCreateRequest {
  name: string,
  description: string,
  qty: number,
  whenCreated: Date | null,
  whenModified: Date | null
}
