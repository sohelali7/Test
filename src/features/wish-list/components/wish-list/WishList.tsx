import { Button, Table } from "@/components";
import { Icons, WishListItem } from "@/constants";
import Image from "next/image";
import { MdOutlineCancel } from "react-icons/md";

interface WishListProps {
  data: WishListItem[];
}

export function WishList({ data }: WishListProps) {
  return (
    <div className="space-y-4">
      <Table
        headerStyles={{
          PRODUCTS: "min-w-[14rem] 2xl: min-w-[20vw]",
          PRICE: "min-w-[10rem] 2xl: min-w-[12vw]",
          "STOCK STATUS": "min-w-[15rem] 2xl: min-w-[14vw]",
          Action: "min-w-[12rem] 2xl: min-w-[8vw]",
        }}
        headers={["PRODUCTS", "PRICE", "STOCK STATUS", "Action"]}
        data={data}
        renderCell={(item, header) => {
          switch (header) {
            case "PRODUCTS":
              return (
                <div className="flex items-center gap-2 2xl:gap-4">
                  <div className=" w-[6rem] h-[5rem] 2xl:w-[7vw] 2xl:h-[7vw]  ">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={200}
                      height={50}
                      className="w-full h-full"
                    />
                  </div>
                  {item.name}
                </div>
              );
            case "PRICE":
              return `$${item.price.toFixed(2)}`;
            case "STOCK STATUS":
              return (
                <div
                  className={`text-[1.2rem] 2xl:text-[1.5vw]  px-2 py-1 rounded-lg w-[9rem] 2xl:w-[11vw] ${
                    item.stock.toLowerCase() === "in stock"
                      ? "bg-green-200 text-green-600"
                      : "bg-red-200 text-red-500"
                  }`}
                >
                  {item.stock}
                </div>
              );
            case "Action":
              return (
                <div className="flex justify-center items-center gap-5">
                  <Button variant="teal" title="Add to Cart" />
                  <MdOutlineCancel
                    color="gray"
                    className=" w-[2rem] h-[2rem] 2xl:w-[2vw] 2xl:h-[2vw] "
                  />
                </div>
              );
            default:
              return null;
          }
        }}
      />
      <div className=" flex flex-col md:flex-row gap-2 items-start md:items-center py-4 2xl:py-[1vw] ">
        <h2 className="text-lg 2xl:text-[1.5vw] font-semibold">Share :</h2>

        <div className=" flex flex-row gap-2 ">
          {Icons.map((items) => {
            const IconComponent = items.component;
            return (
              <div
                key={items.id}
                className="p-[0.7rem] rounded-full bg-teal-500"
              >
                <IconComponent {...items.props} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
