export const getErrorMessage = (error) => {
  return (
    error?.response?.data?.message ||
    error?.message ||
    'Something went wrong'
  );
};

export const formatPrice = (price) => {
  return `${Number(price || 0).toLocaleString('en-US')} EGP`;
};

export const formatDate = (date) => {
  if (!date) return '';

  return new Date(date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const productId = (product) => {
  return product?._id || product?.id;
};