import { useDispatch } from "react-redux";
import { Controller } from "react-hook-form";
import { Loader2 } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

import { closeSheetProduct } from "@/store/slices/ProductSlice";

export const AddUpdateModal = ({
  isOpenSheetProduct,
  isEdit,
  handleSubmit,
  actions,
  control,
  errors,
  isSaveUpdateLoading,
  reset,
  defaultValues,
}) => {
  const dispatch = useDispatch();

  return (
    <Sheet
      open={isOpenSheetProduct}
      onOpenChange={() => {
        dispatch(closeSheetProduct());
        reset(defaultValues);
      }}
    >
      <SheetContent className="p-4 ">
        <ScrollArea className="h-[95vh]">
          <SheetHeader>
            <SheetTitle>
              {isEdit ? "Editar producto" : "Agregar producto"}
            </SheetTitle>

            <SheetDescription>
              {isEdit
                ? "Actualice los datos del producto"
                : "Añada datos del nuevo producto"}
            </SheetDescription>
          </SheetHeader>

          <form className="mt-6 space-y-6" onSubmit={handleSubmit(actions)}>
            {/* NOMBRE INPUT */}
            <div>
              <Controller
                name="name"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre</Label>
                    <Input
                      id="name"
                      placeholder="Ingrese el nombre"
                      value={value}
                      onChange={onChange}
                      autoFocus
                    />
                  </div>
                )}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* PRECIO INPUT */}
            <div>
              <Controller
                name="price"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <div className="space-y-2">
                    <Label htmlFor="price">Precio</Label>
                    <Input
                      type="number"
                      id="price"
                      placeholder="Ingrese el precio"
                      value={value}
                      onChange={onChange}
                    />
                  </div>
                )}
              />
              {errors.price && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.price.message}
                </p>
              )}
            </div>

            {/* STOCK INPUT */}
            <div>
              <Controller
                name="stock"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <div className="space-y-2">
                    <Label htmlFor="stock">Stock</Label>
                    <Input
                      id="stock"
                      type="number"
                      placeholder="Ingrese el stock"
                      value={value}
                      onChange={onChange}
                    />
                  </div>
                )}
              />
              {errors.stock && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.stock.message}
                </p>
              )}
            </div>

            <div className="space-x-2 flex justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  dispatch(closeSheetProduct());
                  reset(defaultValues);
                }}
                disabled={isSaveUpdateLoading}
              >
                Cancelar
              </Button>

              <Button type="submit" disabled={isSaveUpdateLoading}>
                {isSaveUpdateLoading && (
                  <Loader2 className="mr-2 animate-spin" />
                )}

                {isSaveUpdateLoading
                  ? isEdit
                    ? "Actualizando"
                    : "Guardando"
                  : isEdit
                  ? "Actualizar"
                  : "Guardar"}
              </Button>
            </div>
          </form>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};
