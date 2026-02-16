import type { ProductList } from "~/types/index";
export const useFetchProductCard = (options: {
  page: number;
  limit?: number;
}) => {
  const config = useRuntimeConfig();
  const baseUrl = config.public.apiProductCard;

  return useAsyncData<ProductList>(`products-${options.page}`, () =>
    useCustomFetch(`${baseUrl}products`, {
      method: "GET",
      query: options,
    }),
  );
};
