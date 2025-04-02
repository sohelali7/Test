// components/AddressCard.tsx

/**
 * Props for the AddressCard component.
 */
interface AddressCardProps {
  /** Title of the address section (e.g., "Home Address"). */
  title: string;
  /** Name of the individual or business. */
  name: string;
  /** Full address details. */
  address: string;
  /** Email address of the contact. */
  email: string;
  /** Phone number of the contact. */
  phone: string;
}

/**
 * AddressCard Component
 *
 * Displays address-related details including name, address, email, and phone number.
 *
 * @component
 * @param {AddressCardProps} props - Component props.
 * @param {string} props.title - Title of the address section.
 * @param {string} props.name - Name associated with the address.
 * @param {string} props.address - Full address details.
 * @param {string} props.email - Email address.
 * @param {string} props.phone - Phone number.
 * @returns {JSX.Element} A styled card displaying address details.
 */
export function AddressCard({
  title,
  name,
  address,
  email,
  phone,
}: AddressCardProps): JSX.Element {
  return (
    <div className="w-[17rem] 2xl:w-[20vw]">
      <h2 className="text-[1.1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] font-semibold mb-3 border-b">
        <span>{title}</span>
      </h2>
      <p className="text-[1rem] 2xl:text-[1.1vw] 2xl:leading-[2vw] font-semibold">
        {name}
      </p>
      <p className="text-[1rem] 2xl:text-[1.1vw] 2xl:leading-[2vw]">
        {address}
      </p>
      <p className="text-gray-400 mt-2">
        <span className="font-semibold text-[1rem] 2xl:text-[1.1vw] 2xl:leading-[2vw]">
          EMAIL
        </span>
        <br />
        <a
          href={`mailto:${email}`}
          className="text-black font-medium text-[1rem] 2xl:text-[1.1vw] 2xl:leading-[2vw]"
        >
          {email}
        </a>
      </p>
      <p className="text-gray-400 mt-2 text-[1rem] 2xl:text-[1.1vw] 2xl:leading-[2vw]">
        <span className="font-semibold text-[1rem] 2xl:text-[1.1vw] 2xl:leading-[2vw]">
          PHONE
        </span>
        <br />
        {phone}
      </p>
    </div>
  );
}
