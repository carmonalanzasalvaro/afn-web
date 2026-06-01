import { createNavigation } from "next-intl/navigation";
import { routing } from "./i18n/config";

export const { Link, redirect, useRouter, usePathname } =
  createNavigation(routing);