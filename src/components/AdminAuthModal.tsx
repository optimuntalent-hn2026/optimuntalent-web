import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Lock, LogOut, X, AlertCircle, CheckCircle2 } from 'lucide-react';

export const AdminAuthModal: React.FC = () => {
  const {
    user,
    isAdmin,
    authError,
    isAdminModalOpen,
    closeAdminModal,
    signInAsAdmin,
    signOutAdmin,
  } = useAuth();

  useEffect(() => {
    if (!isAdminModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAdminModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAdminModalOpen, closeAdminModal]);

  if (!isAdminModalOpen) return null;

  return (
    <div
      onClick={closeAdminModal}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden text-white"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Acceso de Administrador</h3>
              <p className="text-[11px] text-slate-400">Gestión de plazas vacantes</p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeAdminModal}
            aria-label="Cerrar"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {authError && (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          {isAdmin && user ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <div className="font-bold text-emerald-300">Sesión de administrador activa</div>
                  <div className="text-slate-300 mt-0.5">{user.email}</div>
                  <p className="text-slate-400 mt-1.5 leading-relaxed">
                    Ya puedes editar las Plazas Vacantes y agregar o editar las URLs de las Soluciones Digitales.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href="#soluciones-digitales"
                  onClick={closeAdminModal}
                  className="py-2.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs text-center transition-colors"
                >
                  Soluciones Digitales
                </a>
                <a
                  href="#oportunidades-laborales"
                  onClick={closeAdminModal}
                  className="py-2.5 px-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs text-center transition-colors"
                >
                  Plazas Vacantes
                </a>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => void signOutAdmin()}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-semibold text-xs transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Cerrar sesión</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-xs text-slate-300 leading-relaxed">
                Inicia sesión con la cuenta Google autorizada del administrador para habilitar la carga, edición y eliminación de plazas vacantes.
              </p>

              <button
                type="button"
                onClick={() => void signInAsAdmin()}
                className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-teal-600" />
                <span>Iniciar sesión con Google (Administrador)</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
