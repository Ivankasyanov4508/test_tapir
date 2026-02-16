export const useCustomFetch = <T>(url: string, options: any = {}) => {
  return $fetch<T>(url, {
    ...options,
    onResponseError({ response }) {
      throw createError({
        statusCode: response.status,
        statusMessage: response.statusText,
        data: response._data,
      });
    },
  });
};
