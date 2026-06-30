import type { ComponentType, SVGProps } from "react";
import {
  ServerStackIcon,
  CpuChipIcon,
  ComputerDesktopIcon,
  RectangleGroupIcon,
  ShieldCheckIcon,
  ShieldExclamationIcon,
  KeyIcon,
  LockClosedIcon,
  UsersIcon,
  CloudIcon,
  CommandLineIcon,
  EnvelopeIcon,
  BuildingOfficeIcon,
  BuildingLibraryIcon,
  AcademicCapIcon,
  Square3Stack3DIcon,
  ExclamationTriangleIcon,
  CheckIcon,
  ClockIcon,
  XMarkIcon,
  GlobeAltIcon,
  DocumentIcon,
  RadioIcon,
  CubeTransparentIcon,
  PrinterIcon,
  ArrowDownTrayIcon,
  ArrowLongRightIcon,
  ArrowUpRightIcon,
  ArrowsRightLeftIcon,
  WifiIcon,
  CircleStackIcon,
  IdentificationIcon,
  HashtagIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowsPointingOutIcon,
} from "@heroicons/react/24/outline";

export type IconName =
  | "server"
  | "router"
  | "client"
  | "cable"
  | "shield"
  | "shieldcheck"
  | "key"
  | "lock"
  | "users"
  | "cloud"
  | "terminal"
  | "mail"
  | "building"
  | "landmark"
  | "graduation"
  | "layers"
  | "alert"
  | "check"
  | "clock"
  | "x"
  | "globe"
  | "fileshare"
  | "radio"
  | "box"
  | "printer"
  | "backup"
  | "arrowRight"
  | "arrowUpRight"
  | "swap"
  | "wifi"
  | "stack"
  | "id"
  | "hash"
  | "chevLeft"
  | "chevRight"
  | "expand";

export const ICONS: Record<IconName, ComponentType<SVGProps<SVGSVGElement>>> = {
  server: ServerStackIcon,
  router: CpuChipIcon,
  client: ComputerDesktopIcon,
  cable: RectangleGroupIcon,
  shield: ShieldExclamationIcon,
  shieldcheck: ShieldCheckIcon,
  key: KeyIcon,
  lock: LockClosedIcon,
  users: UsersIcon,
  cloud: CloudIcon,
  terminal: CommandLineIcon,
  mail: EnvelopeIcon,
  building: BuildingOfficeIcon,
  landmark: BuildingLibraryIcon,
  graduation: AcademicCapIcon,
  layers: Square3Stack3DIcon,
  alert: ExclamationTriangleIcon,
  check: CheckIcon,
  clock: ClockIcon,
  x: XMarkIcon,
  globe: GlobeAltIcon,
  fileshare: DocumentIcon,
  radio: RadioIcon,
  box: CubeTransparentIcon,
  printer: PrinterIcon,
  backup: ArrowDownTrayIcon,
  arrowRight: ArrowLongRightIcon,
  arrowUpRight: ArrowUpRightIcon,
  swap: ArrowsRightLeftIcon,
  wifi: WifiIcon,
  stack: CircleStackIcon,
  id: IdentificationIcon,
  hash: HashtagIcon,
  chevLeft: ChevronLeftIcon,
  chevRight: ChevronRightIcon,
  expand: ArrowsPointingOutIcon,
};

export function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const Cmp = ICONS[name];
  return <Cmp className={className} aria-hidden="true" />;
}
