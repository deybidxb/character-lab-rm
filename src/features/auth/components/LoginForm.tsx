'use client';

import { useActionState, useEffect } from 'react';
import { Mail, Lock, Loader2, CheckCircle } from 'lucide-react';
import { loginAction } from '@/app/actions/auth';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { RMFont } from '@/app/fonts';

const initialState = {
  success: false,
  message: '',
};

const LoginForm = () => {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(loginAction, initialState);

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast.success(state.message, {
          className: 'alert alert-sucess',
        });
        setTimeout(() => {
          router.push('/dashboard');
        }, 1500);
      } else {
        toast.error(state.message, {
          className: 'alert alert-error',
        });
      }
    }
  }, [state, router]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-md p-6 sm:p-10 z-10">
        {/* Subtle light leaks mimicking liquid/glass without their own card */}
        <div className="absolute -top-32 -left-32 w-72 h-72 bg-blue-500/20 rounded-full blur-[100px] z-0 pointer-events-none mix-blend-screen" />
        <div className="absolute -bottom-32 -right-32 w-72 h-72 bg-emerald-500/10 rounded-full blur-[100px] z-0 pointer-events-none mix-blend-screen" />

        {/* Content Wrapper */}
        <div className="relative z-10 flex flex-col space-y-10 items-center w-full">
          {/* Glitch Title integration from original */}
          <div className="mb-2 w-full text-center">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }}>
              <div className={`${RMFont.className} text-6xl w-full text-center text-blue-400 login-title mb-10 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]`}>Character Lab</div>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-8 mb-4 text-sm  text-gray-300/80 font-medium tracking-wide">
              Identificación Requerida
            </motion.p>
          </div>

          <form action={formAction} className="w-full flex flex-col space-y-5">
            {/* Input Areas */}
            <div className="my-6s flex flex-col gap-5 my-4">
              {/* Email Space */}
              <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.7, duration: 0.4 }} className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-white/40 group-focus-within:text-blue-400 transition-colors duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Correo electrónico"
                  autoComplete="username"
                  className="w-full pl-12 pr-4 py-3.5 bg-black/30 border border-white/10 hover:border-white/20 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all backdrop-blur-md shadow-inner text-sm tracking-wide"
                />
              </motion.div>

              {/* Password Space */}
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.8, duration: 0.4 }} className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-white/40 group-focus-within:text-blue-400 transition-colors duration-300">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type="password"
                  name="password"
                  required
                  maxLength={20}
                  minLength={9}
                  placeholder="Contraseña Alfanumérica"
                  autoComplete="current-password"
                  className="w-full pl-12 pr-4 py-3.5 bg-black/30 border border-white/10 hover:border-white/20 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all backdrop-blur-md shadow-inner text-sm tracking-widest"
                />
              </motion.div>
            </div>

            {/* Error handling layout block to prevent shifting */}
            <div className="h-6 overflow-hidden flex items-center justify-center">
              <AnimatePresence mode="wait">
                {state.message && !state.success && (
                  <motion.div
                    key={state.message}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="text-xs font-semibold text-red-400/90 text-center flex items-center gap-2">
                    <span>{state.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Action Button */}
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.9, duration: 0.4 }} className="pt-2">
              <button
                type="submit"
                disabled={isPending || state.success}
                className="relative w-full flex items-center justify-center py-4 px-4 border border-transparent rounded-2xl text-sm font-bold text-white bg-to-r from-blue-600/80 to-blue-500/80 hover:from-blue-500 hover:to-blue-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-black/50 transition-all drop-shadow-[0_4px_15px_rgba(59,130,246,0.3)] disabled:opacity-70 disabled:cursor-not-allowed group overflow-hidden">
                {/* Advanced glow liquid effect on hover */}
                <div className="absolute inset-0 w-full h-full bg-white/10 -translate-x-full group-hover:animate-shimmer transition-transform pointer-events-none" />

                {isPending ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" /> Verificando enláce...
                  </span>
                ) : state.success ? (
                  <span className="flex items-center gap-2 text-white">
                    <CheckCircle className="w-5 h-5 text-emerald-300" /> Confirmado
                  </span>
                ) : (
                  'Ingresar'
                )}
              </button>
            </motion.div>
          </form>
        </div>
      </motion.div>
    </>
  );
};

export default LoginForm;
