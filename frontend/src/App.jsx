import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { BadgePlus, RefreshCcw } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CustomPagination } from "@/components/CustomPagination";
import { TableList } from "@/components/Products/TableList";
import { AddUpdateModal } from "@/components/Products/AddUpdateModal";
import { RemoveModal } from "@/components/Products/RemoveModal";

import {
  getProducts,
  openSheetProduct,
  saveOrUpdateProduct,
} from "./store/slices/ProductSlice";

// ** valores por defecto
const defaultValues = {
  name: "",
  price: "",
  stock: "",
};

function App() {
  const dispatch = useDispatch();

  const {
    products,
    isLoadingProducts,
    isSaveUpdateLoading,
    isRemoveLoading,
    openRemoveDialog,
    isOpenSheetProduct,
    selectedProduct,
    isEdit,
    pagination,
  } = useSelector((state) => state.products); // Cambio en el selector

  const { currentPage, totalPages, nextPage, prevPage } = pagination;

  const productSchema = yup.object().shape({
    name: yup.string().required("El nombre es requerido"),
    price: yup
      .number()
      .transform((value, originalValue) =>
        originalValue === "" ? undefined : value
      )
      .typeError("El precio debe ser un número válido")
      .min(0, "El precio debe ser mayor o igual a 0")
      .required("El precio es requerido"),
    stock: yup
      .number()
      .transform((value, originalValue) =>
        originalValue === "" ? undefined : value
      )
      .typeError("El stock debe ser un número válido")
      .min(0, "El stock debe ser mayor o igual a 0")
      .required("El stock es requerido"),
  });

  // ** formulario
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues,
    mode: "all",
    resolver: yupResolver(productSchema),
  });

  // ** cuando se cargue el componente se debe obtener todos los productos
  useEffect(() => {
    dispatch(getProducts({ page: 1 }));
  }, [dispatch]);

  // ** si se está editando se llena el formulario con los campos
  useEffect(() => {
    if (isEdit && selectedProduct) {
      reset(selectedProduct);
    }
  }, [isEdit, selectedProduct, reset]);

  const actions = (product) => {
    dispatch(saveOrUpdateProduct({ product, reset, defaultValues }));
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <Card>
        <CardHeader>
          <CardTitle>Lista de productos</CardTitle>
          <CardDescription>
            A continuación se muestran todos los productos
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-x-2">
            <Button onClick={() => dispatch(getProducts({ page: 1 }))}>
              <RefreshCcw />
            </Button>

            <Button onClick={() => dispatch(openSheetProduct())} >
              <BadgePlus />
              Añadir producto
            </Button>
          </div>

          {/* tabla */}
          <TableList
            products={products}
            isLoadingProducts={isLoadingProducts}
          />

          <CustomPagination
            currentPage={currentPage}
            totalPages={totalPages}
            prevPage={prevPage}
            nextPage={nextPage}
            getData={getProducts}
          />
        </CardContent>
      </Card>

      {/* modal para eliminar un registro */}
      <RemoveModal
        openRemoveDialog={openRemoveDialog}
        selectedProduct={selectedProduct}
        isRemoveLoading={isRemoveLoading}
      />

      {/* modal para crear/actualizar un nuevo registro */}
      <AddUpdateModal
        isOpenSheetProduct={isOpenSheetProduct}
        isEdit={isEdit}
        handleSubmit={handleSubmit}
        actions={actions}
        control={control}
        errors={errors}
        isSaveUpdateLoading={isSaveUpdateLoading}
        reset={reset}
        defaultValues={defaultValues}
      />
    </div>
  );
}

export default App;
