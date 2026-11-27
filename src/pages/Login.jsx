import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { authApi } from '../api/services';
import { useAuth } from '../context/AuthContext';
import Field from '../components/Field';
import { getErrorMessage } from '../utils/helpers';

const schema = Yup.object({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().required('Password is required'),
});

export default function Login() {
  const { saveToken } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const mutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (res) => {
     saveToken(res.data.token);
      toast.success('Welcome back!');
      navigate(location.state?.from || '/', { replace: true });
    },
    onError: (e) => toast.error(getErrorMessage(e)),
  });

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: schema,
    onSubmit: (values) => mutation.mutate(values),
  });

  return (
    <div className="container-x">
      <form onSubmit={formik.handleSubmit} className="mx-auto max-w-md space-y-4 rounded-lg border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Login</h1>
        <Field formik={formik} name="email" label="Email" type="email" placeholder="you@example.com" />
        <Field formik={formik} name="password" label="Password" type="password" placeholder="••••••" />
        <div className="flex items-center justify-between text-sm">
          <Link to="/forgot-password" className="text-brand-600 hover:underline">Forgot password?</Link>
        </div>
        <button type="submit" className="btn-primary w-full" disabled={mutation.isPending}>
          {mutation.isPending ? 'Logging in...' : 'Login'}
        </button>
        <p className="text-center text-sm text-gray-600">
          Don't have an account? <Link to="/register" className="font-semibold text-brand-600">Register</Link>
        </p>
      </form>
    </div>
  );
}
