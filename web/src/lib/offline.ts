// The AWS side of the archive (sign-in, API, database, files) is shut down, so
// nothing past the sign-in works. While this is true, every address on the site
// shows OfflinePage and nobody gets sent to a sign-in that can't work.
// Set it to false once there's a working backend again.
export const ARCHIVE_OFFLINE: boolean = true;
