/**
 * Signs and verifies the JWT we issue to attendees after a successful LINE
 * Login, kept separate from Strapi's own JWT_SECRET (used by the
 * users-permissions plugin) since attendees are not users-permissions users.
 */

import jwt from 'jsonwebtoken';

export interface AttendeeTokenPayload {
  attendeeDocumentId: string;
}

const TOKEN_EXPIRY = '30d';

const getSecret = (): string => {
  const secret = process.env.AUTH_JWT_SECRET;

  if (!secret) {
    throw new Error('AUTH_JWT_SECRET env var is not configured');
  }

  return secret;
};

export const signAttendeeToken = (payload: AttendeeTokenPayload): string =>
  jwt.sign(payload, getSecret(), { expiresIn: TOKEN_EXPIRY });

export const verifyAttendeeToken = (token: string): AttendeeTokenPayload => {
  const decoded = jwt.verify(token, getSecret());

  if (typeof decoded !== 'object' || decoded === null || typeof decoded.attendeeDocumentId !== 'string') {
    throw new Error('Malformed attendee token payload');
  }

  return decoded as AttendeeTokenPayload;
};
