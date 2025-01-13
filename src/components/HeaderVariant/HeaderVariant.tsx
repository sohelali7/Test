import { CommonHeadBar } from "../CommonHeadBar";
import { Header } from "../Header/Header";

export type THeaderVariant = "primary" | "secondary";

interface IHeaderVariant {
  variant: THeaderVariant;
  title: string;
}

export function HeaderVariant({ title, variant }: IHeaderVariant) {
  return (
    <div>
      {variant === "primary" ? (
        <Header/>
      ) : (
        <CommonHeadBar title={title} />
      )}
    </div>
  );
}
