/** Every successful backend response is wrapped as { data }. */
export type ApiEnvelope<T> = {
  data: T;
};

/** One entry of the `details` list that comes with a VALIDATION_ERROR. */
export type ValidationDetail = {
  path: string;
  message: string;
};

/** Every failed backend response has this shape. */
export type ApiErrorBody = {
  error: {
    code: string;
    message: string;
    details?: ValidationDetail[];
  };
};
