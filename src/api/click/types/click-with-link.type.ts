import type  { Click, Link } from "generated/prisma";

export type ClickWithLink = Click & {
  link: Link
}