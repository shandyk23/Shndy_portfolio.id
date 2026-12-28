import React from 'react';
import { SITE_INFO } from '../data/projects';
import { GmailLogo, WhatsAppLogo } from '../components/SkillIcons';
import { MagneticLink, Reveal } from '../components/MagneticButton';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <div className="mx-auto flex min-h-[calc(100dvh-5rem)] w-full max-w-[1024px] flex-col justify-between px-5 pt-8 pb-16 sm:px-10 sm:pt-12 lg:pt-16">
      <div className="flex flex-col items-center gap-8 border-b border-border-hairline pb-12 md:flex-row md:items-start md:gap-12 lg:gap-16">
        {/* Proportional Portrait matching About page exactly */}
        <Reveal className="mx-auto aspect-[3/4] w-full max-w-[220px] shrink-0 overflow-hidden rounded-2xl bg-media transition-colors duration-500 ease-out sm:max-w-[280px] md:mx-0 md:w-[320px] md:max-w-[320px] lg:w-[380px] lg:max-w-[380px]">
          <img
            src={SITE_INFO.portrait}
            alt={SITE_INFO.name}
            className="h-full w-full select-none object-cover object-top"
            draggable={false}
          />
        </Reveal>

        {/* Details & Direct Clickable Contact Actions */}
        <div className="flex w-full min-w-0 flex-col items-center text-center md:items-start md:pt-8 md:text-left">
          <Reveal i={1}>
            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-muted sm:text-[12px]">
              {SITE_INFO.role}
            </p>
            <h1 className="mt-2 text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[36px]">
              {SITE_INFO.name}
            </h1>
          </Reveal>

          {/* Direct Clickable Gmail Action (BOTH logo & text) */}
          <Reveal i={2} className="mt-7">
            <MagneticLink
              href={SITE_INFO.emailHref}
              ariaLabel={`Compose email to ${SITE_INFO.email}`}
              className="group inline-flex flex-col items-center gap-2.5 cursor-pointer md:items-start"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border-hairline bg-card p-1.5 transition-colors duration-300 ease-out group-hover:bg-media">
                <GmailLogo className="h-9 w-9" />
              </span>
              <span className="link-sweep break-all text-[14px] font-medium leading-5 text-ink">
                {SITE_INFO.email}
              </span>
            </MagneticLink>
          </Reveal>

          {/* Direct Clickable WhatsApp Action (BOTH logo & text) */}
          <Reveal i={3} className="mt-6">
            <MagneticLink
              href={SITE_INFO.whatsappHref}
              external
              ariaLabel={`Chat on WhatsApp with ${SITE_INFO.whatsappDisplay}`}
              className="group inline-flex flex-col items-center gap-2.5 cursor-pointer md:items-start"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl">
                <WhatsAppLogo className="h-12 w-12" />
              </span>
              <span className="link-sweep text-[14px] font-medium leading-5 tabular-nums text-ink">
                {SITE_INFO.whatsappDisplay}
              </span>
            </MagneticLink>
          </Reveal>
        </div>
      </div>

      {/* Bottom Navigation */}
      <footer className="pt-10 text-center">
        <div className="flex flex-wrap items-center justify-center gap-8">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="link-sweep text-[15px] sm:text-[16px] font-semibold text-ink cursor-pointer"
          >
            Back to Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/projects')}
            className="link-sweep text-[15px] sm:text-[16px] font-semibold text-ink cursor-pointer"
          >
            See Projects
          </button>
        </div>
      </footer>
    </div>
  );
}
