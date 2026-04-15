import { IPaginate } from "@/types/paginate";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ReactPaginate from "react-paginate";

type Props = {
  paginate: Pick<IPaginate, "current_page" | "last_page">;
  onPageChange: (selectedItem: { selected: number }) => void;
};

export function Paginate({ paginate, onPageChange }: Props) {
  if (paginate && paginate.last_page) {
    return (
      <ReactPaginate
        nextLabel={<ChevronRight strokeWidth={3} className="text-zinc-700 w-4 h-4" />}
        forcePage={paginate?.current_page ? paginate.current_page - 1 : 0}
        onPageChange={onPageChange}
        pageRangeDisplayed={2}
        marginPagesDisplayed={2}
        pageCount={paginate.last_page}
        previousLabel={<ChevronLeft strokeWidth={3} className="text-zinc-700 w-4 h-4" />}
        pageClassName="page-item"
        pageLinkClassName="page-link"
        previousClassName="page-item-prev"
        previousLinkClassName="page-link"
        nextClassName="page-item"
        nextLinkClassName="page-link"
        breakLabel="..."
        breakClassName="page-item-break"
        breakLinkClassName="page-link"
        containerClassName="pagination"
        activeClassName="active"
        renderOnZeroPageCount={null}
      />
    );
  }

  return null;
}
