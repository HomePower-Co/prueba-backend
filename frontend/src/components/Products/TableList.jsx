import { useDispatch } from "react-redux";
import { MoreVertical, Pencil, Search, Trash } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableCaption,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/Loading";

import { openEdit, openRemoveDialogHandler } from "@/store/slices/ProductSlice";

export const TableList = ({ products, isLoadingProducts }) => {
  const dispatch = useDispatch();

  return (
    <Table className="mt-4">
      <TableCaption>Lista de productos</TableCaption>
      <TableHeader>
        <TableRow className="uppercase font-medium">
          <TableCell>Nombre</TableCell>
          <TableCell>Precio</TableCell>
          <TableCell>Stock</TableCell>
          <TableCell>Acciones</TableCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {isLoadingProducts ? (
          <TableRow>
            <TableCell colSpan={4}>
              <Loading />
            </TableCell>
          </TableRow>
        ) : (
          products.map((product) => (
            <TableRow key={product.id}>
              <TableCell className="capitalize">{product.name}</TableCell>
              <TableCell className="capitalize">{product.price}</TableCell>
              <TableCell>{product.stock}</TableCell>

              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost">
                      <MoreVertical />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuLabel>Centro de acciones</DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-zinc-700" />

                    <DropdownMenuItem
                      className="cursor-pointer hover:bg-gray-300"
                      onSelect={() => dispatch(openEdit(product))}
                    >
                      <Pencil />
                      <span>Editar</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="cursor-pointer hover:text-white text-destructive hover:bg-destructive"
                      onSelect={() =>
                        dispatch(openRemoveDialogHandler(product))
                      }
                    >
                      <Trash />
                      <span>Eliminar</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};
