export interface IndustratError extends Error{
  status: number,
  message: string
}
