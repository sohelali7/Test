import {
  AccountIcon,
  DeliveryIcon,
  PolicyIcon,
  ReturnIcon,
  Shopping,
  WalletIcon,
} from "@/features";
import { Faqs } from "./account-creation-login";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const tabs: { name: keyof typeof Faqs; icon?: any }[] = [
  { name: "Account", icon: AccountIcon },
  { name: "Shopping", icon: Shopping },
  { name: "Payment", icon: WalletIcon },
  { name: "Delivery", icon: DeliveryIcon },
  { name: "Return", icon: ReturnIcon },
  { name: "Policy", icon: PolicyIcon },
];
