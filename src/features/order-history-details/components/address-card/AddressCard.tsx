// components/AddressCard.tsx

interface AddressCardProps {
  title: string;
  name: string;
  address: string;
  email: string;
  phone: string;
}

export function AddressCard({title, name, address, email, phone }: AddressCardProps) {
  return (
    <div className="w-full md:border-r pr-4">
      <h2 className="text-[1.1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] font-semibold mb-2 border-b">
       
          <span>{title}</span>
       
      </h2>
      <p className=" text-[1rem] 2xl:text-[1.1vw] 2xl:leading-[2vw]font-semibold">
        {name}
      </p>
      <p className="text-gray-600 text-[1rem] 2xl:text-[1.1vw] 2xl:leading-[2vw]">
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
