import { useDispatch } from "react-redux";
import { Loader2 } from "lucide-react";

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

import {
  closeRemoveDialogHandler,
  removeProducts,
} from "@/store/slices/ProductSlice";

export const RemoveModal = ({
  openRemoveDialog,
  selectedProduct,
  isRemoveLoading,
}) => {
  const dispatch = useDispatch();
  return (
    <AlertDialog
      open={openRemoveDialog}
      onOpenChange={() => dispatch(closeRemoveDialogHandler())}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            ¿Estás seguro de eliminar el producto {selectedProduct?.name}?
          </AlertDialogTitle>
          <AlertDialogDescription>
            Esta acción no se puede deshacer.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isRemoveLoading}>
            Cancelar
          </AlertDialogCancel>
          <Button
            disabled={isRemoveLoading}
            variant="destructive"
            onClick={() => dispatch(removeProducts())}
          >
            {isRemoveLoading ? (
              <>
                <Loader2 className="mr-2 animate-spin" />
                Eliminando...
              </>
            ) : (
              "Eliminar"
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
