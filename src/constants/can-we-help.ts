import { FaCreditCard, FaTruck, FaBox, FaShieldAlt } from "react-icons/fa";
import { CiUser } from "react-icons/ci";
import { AiOutlineShoppingCart } from "react-icons/ai";
export const tabs = [
  { name: "Account", icon: CiUser },
  { name: "Shopping", icon: AiOutlineShoppingCart },
  { name: "Payment", icon: FaCreditCard },
  { name: "Delivery", icon: FaTruck },
  { name: "Return", icon: FaBox },
  { name: "Policy", icon: FaShieldAlt },
];
