'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, Snowflake } from 'lucide-react';

const PromoPopup = () => {
  const [visible, setVisible] = useState(false);
  const [animIn, setAnimIn] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(true);
      requestAnimationFrame(() => setTimeout(() => setAnimIn(true), 10));
    }, 1800);
    return () => clearTimeout(t);
  }, []);

  const dismiss = () => {
    setAnimIn(false);
    setTimeout(() => setVisible(false), 350);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{
        background: animIn ? 'rgba(0,0,0,0.52)' : 'rgba(0,0,0,0)',
        backdropFilter: animIn ? 'blur(4px)' : 'blur(0px)',
        transition: 'background 0.35s ease, backdrop-filter 0.35s ease',
      }}
      onClick={(e) => { if (e.target === e.currentTarget) dismiss(); }}
    >
      <div
        style={{
          opacity: animIn ? 1 : 0,
          transform: animIn ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.97)',
          transition: 'opacity 0.35s ease, transform 0.35s ease',
        }}
        className="relative w-full max-w-sm md:max-w-2xl max-h-[92vh] overflow-y-auto bg-slate-950/85 backdrop-blur-2xl border border-white/10 shadow-2xl overflow-hidden"
      >
        {/* Subtle top accent line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/25 to-transparent" />

        {/* Close */}
        <button
          onClick={dismiss}
          aria-label="Close"
          className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors z-10"
        >
          <X size={18} strokeWidth={1.5} />
        </button>

        <div className="px-4 sm:px-10 pt-10 pb-8 text-center">
          {/* Header */}
          <p className="text-white/70 text-[10px] uppercase tracking-[0.35em]">
            Limited Time Offers
          </p>
          <p className="text-white/45 text-[10px] uppercase tracking-[0.3em] mt-1.5">
            Ofertas por Tiempo Limitado
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3 md:gap-4">
            {/* ── OFFER 1: 1 MONTH FREE ── */}
            <div className="relative border border-white/10 bg-white/[0.03] px-3 md:px-6 pt-7 md:pt-8 pb-6 md:pb-7 flex flex-col items-center">
              <p className="text-white/60 text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] mb-3 md:mb-4">
                Move-In Special
              </p>
              <p className="text-white/80 text-[10px] md:text-[11px] uppercase tracking-[0.25em] mb-1">Up to</p>
              <span
                className="font-serif text-white leading-none text-[3.75rem] md:text-[5.5rem]"
                style={{ fontWeight: 700, lineHeight: 0.9 }}
              >
                1
              </span>
              <span className="mt-3 text-white text-[11px] md:text-base font-light tracking-[0.2em] uppercase">Month</span>
              <span className="text-white text-2xl md:text-3xl font-serif italic tracking-wide" style={{ lineHeight: 1.1 }}>
                Free!
              </span>
              <div className="w-10 h-px bg-white/20 my-4 md:my-5" />
              <p className="text-white/70 text-xs md:text-sm font-serif italic leading-snug">
                Hasta 1 Mes Gratis!
              </p>
            </div>

            {/* ── OFFER 2: DECEMBER $0 APPLICATION FEE ── */}
            <div className="relative border border-white/25 bg-white/[0.07] px-3 md:px-6 pt-7 md:pt-8 pb-6 md:pb-7 flex flex-col items-center shadow-[0_0_40px_-12px_rgba(255,255,255,0.25)]">
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-white text-slate-900 text-[8px] md:text-[9px] font-bold uppercase tracking-[0.2em] md:tracking-[0.25em] px-2.5 md:px-3 py-1 whitespace-nowrap">
                December Only
              </span>
              <p className="flex items-center gap-2 whitespace-nowrap text-white/60 text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] mb-3 md:mb-4">
                <Snowflake size={11} strokeWidth={1.5} className="hidden md:block" />
                December Special
                <Snowflake size={11} strokeWidth={1.5} className="hidden md:block" />
              </p>
              <p className="text-white/80 text-[10px] md:text-[11px] uppercase tracking-[0.25em] mb-1">Pay</p>
              <span
                className="font-serif text-white leading-none text-[3.75rem] md:text-[5.5rem]"
                style={{ fontWeight: 700, lineHeight: 0.9 }}
              >
                $0
              </span>
              <span className="mt-3 text-white text-[11px] md:text-base font-light tracking-[0.2em] uppercase">Application</span>
              <span className="text-white text-2xl md:text-3xl font-serif italic tracking-wide" style={{ lineHeight: 1.1 }}>
                Fee!
              </span>
              <div className="w-10 h-px bg-white/20 my-4 md:my-5" />
              <p className="text-white/70 text-xs md:text-sm font-serif italic leading-snug">
                $0 de Cuota de Solicitud!
              </p>
            </div>
          </div>

          <p className="text-white/50 text-[10px] mt-6 tracking-wide leading-relaxed">
            Offers available for qualified applicants.
            <br />
            Ofertas disponibles para solicitantes calificados.
          </p>

          {/* CTA */}
          <Link
            href="/contact"
            onClick={dismiss}
            className="mt-6 block w-full md:max-w-sm md:mx-auto bg-white text-slate-900 py-4 text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] md:tracking-[0.2em] hover:bg-slate-100 transition-colors"
          >
            Stop by to Tour / Agenda un Recorrido
          </Link>

          <button
            onClick={dismiss}
            className="mt-4 text-white/50 text-[10px] uppercase tracking-widest hover:text-white/80 transition-colors"
          >
            Maybe later
          </button>
        </div>

        {/* Subtle bottom accent */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>
    </div>
  );
};

export default PromoPopup;
