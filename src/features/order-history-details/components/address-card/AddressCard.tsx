// components/AddressCard.tsx

interface AddressCardProps {
  title: string;
  name: string;
  address: string;
  email: string;
  phone: string;
}

export function AddressCard({
  title,
  name,
  address,
  email,
  phone,
}: AddressCardProps) {
  return (
    <div className="w-full border-r pr-4 ">
      <h2 className="text-lg font-semibold mb-2 border-b">{title}</h2>
      <p className="font-semibold">{name}</p>
      <p className="text-gray-600">{address}</p>
      <p className="text-gray-600 mt-2">
        <span className="font-semibold">EMAIL</span> <br />
        <a href={`mailto:${email}`} className="text-black font-medium">
          {email}
        </a>
      </p>
      <p className="text-gray-600 mt-2">
        <span className="font-semibold">PHONE</span> <br />
        {phone}
      </p>
    </div>
  );
}
