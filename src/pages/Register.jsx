import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { authApi } from '../api/services';
import Field from '../components/Field';
import { getErrorMessage } from '../utils/helpers';

const schema = Yup.object({
  name: Yup.string().min(3, 'Min 3 characters').max(20, 'Max 20 characters').required('Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string()
    .matches(/^01[0125][0-9]{8}$/, 'Enter a valid Egyptian phone number')
    .required('Phone is required'),
  password: Yup.string().min(6, 'Min 6 characters').required('Password is required'),
  rePassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords do not match')
    .required('Confirm your password'),
});

export default function Register() {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: authApi.register,
    onSuccess: () => {
      toast.success('Account created, please login');
      navigate('/login');
    },
    onError: (e) => toast.error(getErrorMessage(e)),
  });

  const formik = useFormik({
    initialValues: { name: '', email: '', phone: '', password: '', rePassword: '' },
    validationSchema: schema,
    onSubmit: (values) => mutation.mutate(values),
  });

  return (
    <div className="container-x">
      <form onSubmit={formik.handleSubmit} className="mx-auto max-w-md space-y-4 rounded-lg border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Register Now</h1>
        <Field formik={formik} name="name" label="Name" placeholder="John Doe" />
        <Field formik={formik} name="email" label="Email" type="email" placeholder="you@example.com" />
        <Field formik={formik} name="phone" label="Phone" type="tel" placeholder="01012345678" />
        <Field formik={formik} name="password" label="Password" type="password" />
        <Field formik={formik} name="rePassword" label="Confirm password" type="password" />
        <button type="submit" className="btn-primary w-full" disabled={mutation.isPending}>
          {mutation.isPending ? 'Creating account...' : 'Register'}
        </button>
        <p className="text-center text-sm text-gray-600">
          Already have an account? <Link to="/login" className="font-semibold text-brand-600">Login</Link>
        </p>
      </form>
    </div>
  );
}

