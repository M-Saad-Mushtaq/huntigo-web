export class ApiError extends Error {
  statusCode: number
  
  constructor(message: string, statusCode: number) {
    super(message)
    this.statusCode = statusCode
    Object.setPrototypeOf(this, ApiError.prototype)
  }

  static badRequest(message: string) {
    return new ApiError(message, 400)
  }

  static unauthorized(message = 'Unauthorized') {
    return new ApiError(message, 401)
  }

  static notFound(message = 'Resource not found') {
    return new ApiError(message, 404)
  }

  static conflict(message = 'Resource already exists') {
    return new ApiError(message, 409)
  }

  static internal(message = 'Internal server error') {
    return new ApiError(message, 500)
  }
}

export const handleApiError = (error: unknown) => {
  if (error instanceof ApiError) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: error.statusCode }
    )
  }
  
  console.error('Unhandled error:', error)
  return new Response(
    JSON.stringify({ error: 'Internal Server Error' }),
    { status: 500 }
  )
}
