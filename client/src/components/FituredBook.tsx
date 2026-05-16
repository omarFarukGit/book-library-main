import { BookCard } from "@/components/BookCard";
import { getAllbooks } from "@/libs/data";
import { TBook } from "@/types/bookType";

const FituredBook = async () => {
  const books = await getAllbooks();
  console.log(books);
  return (
    <div className=" max-w-7xl mx-auto space-y-4 ">
      <h1 className=" text-2xl ">Fetured Books</h1>
      <div className=" grid grid-cols-4 gap-3">
        {books?.data?.slice(6, 10).map((book: TBook) => (
          <BookCard key={book._id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default FituredBook;
