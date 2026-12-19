import { handleForwardEmail } from './_core.mjs';

export default async function handler(req, res) {
  return handleForwardEmail(req, res);
}
