import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import toast from 'react-hot-toast';
import { authApi } from '../api/services';
import Field from '../components/Field';
import { getErrorMessage } from '../utils/helpers';

// 3 steps in one page: 1) email -> 2) reset code -> 3) new password
export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const emailForm = useFormik({
    initialValues: { email: '' },
    validationSchema: Yup.object({ email: Yup.string().email('Invalid email').required('Email is required') }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await authApi.forgotPassword(values.email);
        setEmail(values.email);
        toast.success('Reset code sent to your email');
        setStep(2);
      } catch (e) {
        toast.error(getErrorMessage(e));
      } finally {
        setSubmitting(false);
      }
    },
  });

  const codeForm = useFormik({
    initialValues: { resetCode: '' },
    validationSchema: Yup.object({ resetCode: Yup.string().required('Code is required') }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await authApi.verifyResetCode(values.resetCode.trim());
        toast.success('Code verified');
        setStep(3);
      } catch (e) {
        toast.error(getErrorMessage(e));
      } finally {
        setSubmitting(false);
      }
    },
  });

  const passForm = useFormik({
    initialValues: { newPassword: '', confirm: '' },
    validationSchema: Yup.object({
      newPassword: Yup.string().min(6, 'Min 6 characters').required('Password is required'),
      confirm: Yup.string()
        .oneOf([Yup.ref('newPassword')], 'Passwords do not match')
        .required('Confirm your password'),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await authApi.resetPassword(email, values.newPassword);
        toast.success('Password changed, please login');
        navigate('/login');
      } catch (e) {
        toast.error(getErrorMessage(e));
      } finally {
        setSubmitting(false);
      }
    },
  });

  const card = 'mx-auto max-w-md space-y-4 rounded-lg border bg-white p-6 shadow-sm';

  return (
    <div className="container-x">
      {step === 1 && (
        <form onSubmit={emailForm.handleSubmit} className={card}>
          <h1 className="text-2xl font-bold">Forgot password</h1>
          <p className="text-sm text-gray-500">Enter your email and we will send you a reset code.</p>
          <Field formik={emailForm} name="email" label="Email" type="email" />
          <button type="submit" className="btn-primary w-full" disabled={emailForm.isSubmitting}>
            {emailForm.isSubmitting ? 'Sending...' : 'Send code'}
          </button>
          <p className="text-center text-sm"><Link to="/login" className="text-brand-600">Back to login</Link></p>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={codeForm.handleSubmit} className={card}>
          <h1 className="text-2xl font-bold">Verify code</h1>
          <p className="text-sm text-gray-500">Enter the code we sent to {email}.</p>
          <Field formik={codeForm} name="resetCode" label="Reset code" placeholder="123456" />
          <button type="submit" className="btn-primary w-full" disabled={codeForm.isSubmitting}>
            {codeForm.isSubmitting ? 'Verifying...' : 'Verify'}
          </button>
        </form>
      )}

      {step === 3 && (
        <form onSubmit={passForm.handleSubmit} className={card}>
          <h1 className="text-2xl font-bold">Reset password</h1>
          <Field formik={passForm} name="newPassword" label="New password" type="password" />
          <Field formik={passForm} name="confirm" label="Confirm new password" type="password" />
          <button type="submit" className="btn-primary w-full" disabled={passForm.isSubmitting}>
            {passForm.isSubmitting ? 'Saving...' : 'Reset password'}
          </button>
        </form>
      )}
    </div>
  );
}
