import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { authApi } from '../api/services';
import { useAuth } from '../context/AuthContext';
import Field from '../components/Field';
import { getErrorMessage } from '../utils/helpers';

const schema = Yup.object({
  currentPassword: Yup.string().required('Current password is required'),
  password: Yup.string().min(6, 'Min 6 characters').required('New password is required'),
  rePassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords do not match')
    .required('Confirm your new password'),
});

export default function ChangePassword() {
  const { saveToken } = useAuth();

  const mutation = useMutation({
    mutationFn: authApi.changePassword,
    onSuccess: (res, _vars) => {
      // API returns a fresh token after the password changes
      if (res?.token) saveToken(res.token);
      toast.success('Password updated successfully');
      formik.resetForm();
    },
    onError: (e) => toast.error(getErrorMessage(e)),
  });

  const formik = useFormik({
    initialValues: { currentPassword: '', password: '', rePassword: '' },
    validationSchema: schema,
    onSubmit: (values) => mutation.mutate(values),
  });

  return (
    <div className="container-x">
      <form onSubmit={formik.handleSubmit} className="mx-auto max-w-md space-y-4 rounded-lg border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Change password</h1>
        <Field formik={formik} name="currentPassword" label="Current password" type="password" />
        <Field formik={formik} name="password" label="New password" type="password" />
        <Field formik={formik} name="rePassword" label="Confirm new password" type="password" />
        <button type="submit" className="btn-primary w-full" disabled={mutation.isPending}>
          {mutation.isPending ? 'Updating...' : 'Update password'}
        </button>
      </form>
    </div>
  );
}
