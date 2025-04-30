/* eslint-disable react/prop-types */

import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./ui/pagination";

export const CustomPagination = ({
  currentPage,
  totalPages,
  prevPage,
  nextPage,
  getData,
}) => {
  const dispatch = useDispatch();

  const [visiblePages, setVisiblePages] = useState([]);

  useEffect(() => {
    const calculateVisiblePages = () => {
      const maxVisiblePages = 5;
      let startPage, endPage;

      if (totalPages <= maxVisiblePages) {
        startPage = 1;
        endPage = totalPages;
      } else if (currentPage <= 3) {
        startPage = 1;
        endPage = 5;
      } else if (currentPage + 2 >= totalPages) {
        startPage = totalPages - 4;
        endPage = totalPages;
      } else {
        startPage = currentPage - 2;
        endPage = currentPage + 2;
      }

      const pages = [];
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }

      setVisiblePages(pages);
    };

    calculateVisiblePages();
  }, [currentPage, totalPages]);

  return (
    <Pagination className={"mt-4"}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#"
            className={`${
              prevPage === null
                ? "opacity-50 cursor-not-allowed"
                : "cursor-pointer"
            }`}
            onClick={() =>
              prevPage !== null && dispatch(getData({ page: prevPage }))
            }
          >
            Anterior
          </PaginationPrevious>
        </PaginationItem>

        {visiblePages[0] > 1 && (
          <PaginationItem>
            <PaginationLink
              href="#"
              onClick={() => dispatch(getData({ page: 1 }))}
              className={`${
                1 === currentPage && "bg-blue-400 text-white"
              } hover:bg-blue-400 hover:text-white`}
            >
              1
            </PaginationLink>
          </PaginationItem>
        )}

        {/* paginas */}
        {visiblePages.map((page) => (
          <PaginationItem
            key={page}
            onClick={() => dispatch(getData({ page }))}
          >
            <PaginationLink
              href="#"
              isActive={page === currentPage}
              className={`${
                page === currentPage && "bg-blue-400 text-white"
              } hover:bg-blue-400 hover:text-white`}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}

        {visiblePages[visiblePages.length - 1] < totalPages && (
          <>
            {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}

            <PaginationItem>
              <PaginationLink
                href="#"
                onClick={() => dispatch(getData({ page: totalPages }))}
                className={`${
                  totalPages === currentPage && "bg-blue-400 text-white"
                } hover:bg-blue-400 hover:text-white`}
              >
                {totalPages}
              </PaginationLink>
            </PaginationItem>
          </>
        )}

        <PaginationItem>
          <PaginationNext
            href="#"
            className={`${
              nextPage === null
                ? "opacity-50 cursor-not-allowed"
                : "cursor-pointer"
            }`}
            onClick={() =>
              nextPage !== null && dispatch(getData({ page: nextPage }))
            }
          >
            Siguiente
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};
