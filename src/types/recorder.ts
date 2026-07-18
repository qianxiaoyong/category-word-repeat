export type RecorderStatus =
  | "idle"
  | "requesting_permission"
  | "recording"
  | "ready"
  | "unsupported"
  | "permission_denied"
  | "error";
