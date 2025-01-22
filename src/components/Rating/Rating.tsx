export const Rating = ({ rating }: { rating: number }) => {
    const stars = Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={`text-yellow-500 ${index < rating ? "text-yellow-500" : "text-gray-300"}`}>
        ★
      </span>
    ));
    return <div className="flex">{stars}</div>;
  };