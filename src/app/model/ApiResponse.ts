import { ErrorMessageResponse } from "./ErrorMessageResponse"

export interface ApiResponse<T>{
    response: T
    error: ErrorMessageResponse | null
}