export const HTTP_ERROR_MESSAGE = {
  MISSING_FIELDS: 'Operation and result are required fields.',
  INVALID_DATA_TYPES: 'Operation must be a string and result must be a valid number.',
  INTERNAL_SERVER_ERROR: 'An unexpected error occurred while processing your request.',
  DATABASE_CONNECTION_ERROR: 'Failed to connect to the database.',
  SAVE_FAILED: 'Failed to save calculation history.',
} as const;
