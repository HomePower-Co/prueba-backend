import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";

const initialState = {
  products: [],
  isLoadingProducts: false,
  isSaveUpdateLoading: false,
  isRemoveLoading: false,
  openRemoveDialog: false,
  isOpenSheetProduct: false,
  isOpenDetails: false,
  selectedProduct: null,
  isEdit: false,
  error: null,
  pagination: {
    total: 0,
    currentPage: 0,
    pageSize: 0,
    totalPages: 0,
    nextPage: null,
    prevPage: null,
  },
};

// ** thunk para obtener todos los productos
export const getProducts = createAsyncThunk(
  "products/getProducts",
  async ({ page }, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(
        `/api/products?page=${page}&pageSize=10`
      );

      return data.data;
    } catch (error) {
      const messageError =
        error.response?.data?.message || "error al obtener los productos";

      toast.error(messageError);
      return rejectWithValue(messageError);
    }
  }
);

// ** thunk para eliminar un producto
export const removeProducts = createAsyncThunk(
  "products/removeProducts",
  async (_, { dispatch, rejectWithValue, getState }) => {
    try {
      // ** acceder a selectedProduct
      const { selectedProduct } = getState().products;

      const { data } = await axios.delete(
        `/api/products/${selectedProduct.id}`
      );

      toast.success(data.message);
      dispatch(closeRemoveDialogHandler());
      dispatch(getProducts({ page: 1 }));
    } catch (error) {
      const messageError =
        error.response?.data?.message || "error al eliminar el producto";

      toast.error(messageError);
      dispatch(closeRemoveDialogHandler());
      return rejectWithValue(messageError);
    }
  }
);

// ** thunk para guardar/editar un producto
export const saveOrUpdateProduct = createAsyncThunk(
  "products/saveOrUpdateProduct",
  async (
    { product, reset, defaultValues },
    { dispatch, rejectWithValue, getState }
  ) => {
    try {
      // ** acceder a el estado isEdit y selectedProduct
      const { isEdit, selectedProduct } = getState().products;

      const method = isEdit ? "put" : "post";
      const url = isEdit
        ? `/api/products/${selectedProduct.id}`
        : "/api/products";

      const { data } = await axios[method](url, product);
      toast.success(data.message);
      reset(defaultValues);
      dispatch(closeSheetProduct());
      dispatch(getProducts({ page: 1 }));
    } catch (error) {
      const messageError =
        error.response?.data?.message || "error al guardar/editar el producto";

      toast.error(messageError);
      return rejectWithValue(messageError);
    }
  }
);

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    // ** funcion para abrir el modal de eliminacion
    openRemoveDialogHandler: (state, action) => {
      state.selectedProduct = action.payload;
      state.openRemoveDialog = true;
    },

    // ** funcion para cerrar el modal de eliminacion
    closeRemoveDialogHandler: (state) => {
      state.selectedProduct = null;
      state.openRemoveDialog = false;
    },

    // ** funcion para abrir el modal de agregar/editar
    openSheetProduct: (state) => {
      state.isOpenSheetProduct = true;
    },

    closeSheetProduct: (state) => {
      state.isOpenSheetProduct = false;
      state.isEdit = false;
      state.selectedProduct = null;
    },

    // ** funcion para abrir el modal de detalles
    openDetails: (state, action) => {
      state.selectedProduct = action.payload;
      state.isOpenDetails = true;
    },

    // ** funcion para cerrar el modal de detalles
    closeDetails: (state) => {
      state.selectedProduct = null;
      state.isOpenDetails = false;
    },

    // ** manejar el estado de edicion (abrir el modal de edicion)
    openEdit: (state, action) => {
      state.isEdit = true;
      state.selectedProduct = action.payload;
      state.isOpenSheetProduct = true;
    },
  },

  extraReducers: (builder) => {
    // ** cuando se obtienen todos los productos
    builder.addCase(getProducts.pending, (state) => {
      state.isLoadingProducts = true;
      state.error = null;
    });

    builder.addCase(getProducts.fulfilled, (state, action) => {
      state.isLoadingProducts = false;
      state.products = action.payload.items;
      state.pagination = action.payload.pagination;
    });

    builder.addCase(getProducts.rejected, (state, action) => {
      state.isLoadingProducts = false;
      state.error = action.payload;
    });

    // ** cuando se elimina un producto
    builder.addCase(removeProducts.pending, (state) => {
      state.isRemoveLoading = true;
    });

    builder.addCase(removeProducts.fulfilled, (state) => {
      state.isRemoveLoading = false;
    });

    builder.addCase(removeProducts.rejected, (state, action) => {
      state.isRemoveLoading = false;
      state.error = action.payload;
    });

    // ** cuando se guarda/edita un producto
    builder.addCase(saveOrUpdateProduct.pending, (state) => {
      state.isSaveUpdateLoading = true;
    });

    builder.addCase(saveOrUpdateProduct.fulfilled, (state) => {
      state.isSaveUpdateLoading = false;
    });

    builder.addCase(saveOrUpdateProduct.rejected, (state, action) => {
      state.isSaveUpdateLoading = false;
      state.error = action.payload;
    });
  },
});

export const {
  openRemoveDialogHandler,
  closeRemoveDialogHandler,
  openSheetProduct,
  closeSheetProduct,
  openDetails,
  closeDetails,
  openEdit,
} = productSlice.actions;

export default productSlice.reducer;
