export class ZdError extends Error {
  constructor({ code = 'ERROR', message, target = null, details = [] } = {}) {
    super(message || code);
    this.name = 'ZdError';
    this.code = code;
    this.target = target;
    this.details = details;
  }
}

export function validationError(message, target, details = []) {
  return new ZdError({ code: 'VALIDATION_ERROR', message, target, details });
}

export function notFound(message = 'Content not found', target = null) {
  return new ZdError({ code: 'NOT_FOUND', message, target });
}

export function upstreamError(message, details = []) {
  return new ZdError({ code: 'UPSTREAM_ERROR', message, details });
}

export function authError(message = 'Authentication failed') {
  return new ZdError({ code: 'AUTH_ERROR', message });
}

export function downloadError(message, details = []) {
  return new ZdError({ code: 'DOWNLOAD_ERROR', message, details });
}
