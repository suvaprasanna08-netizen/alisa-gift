import React, { useState } from 'react';
import { ArrowLeft, KeyRound } from 'lucide-react';
import { SECRET_FRIEND_LETTER } from '../data/contentData';
import { Language } from '../types/universe';
import { audioEngine } from '../lib/audioEngine';

interface SecretLetterRoomProps {
  lang: Language;
  soundEnabled: boolean;
  onBack: () => void;
  onReadLetter: () => void;
}

export const SecretLetterRoom: React.FC<SecretLetterRoomProps> = ({
  lang,
  soundEnabled,
  onBack,
  onReadLetter,
}) => {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    audioEngine.playChime('gift', soundEnabled);
    setOpened(true);
    onReadLetter();
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-3xl flex-col items-center justify-center px-4 py-14">
      <div className="mb-8 w-full">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-2 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--accent-gold)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === 'ru' ? 'Вернуться в деревню' : 'Back to village'}</span>
        </button>
      </div>

      {!opened ? (
        <div className="surface-card flex w-full flex-col items-center rounded-2xl p-10 text-center sm:p-14">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]">
            <KeyRound className="h-7 w-7" />
          </div>
          <h1 className="font-display mt-6 text-balance text-3xl font-medium text-[var(--text-primary)] sm:text-5xl">
            {SECRET_FRIEND_LETTER.title[lang]}
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
            {lang === 'ru'
              ? 'Золотой ключ тихо провернулся в замке. Внутри ждёт конверт, который был оставлен специально для тебя.'
              : 'The golden key turned softly in the lock. Inside waits an envelope left especially for you.'}
          </p>
          <button
            type="button"
            onClick={handleOpen}
            className="mt-8 inline-flex h-12 cursor-pointer items-center rounded-full bg-[var(--accent-gold)] px-8 text-sm font-semibold text-[#111524] transition-opacity hover:opacity-90"
          >
            {lang === 'ru' ? 'Открыть конверт' : 'Open the envelope'}
          </button>
        </div>
      ) : (
        <div className="animate-fade-in-up w-full rounded-2xl border border-[#e2c27d]/35 bg-[#faf6ee] p-8 text-[#252133] shadow-2xl sm:p-14">
          <p className="text-center text-xs font-medium tracking-widest text-[#9a7028]">
            {SECRET_FRIEND_LETTER.title[lang]}
          </p>
          <div className="font-hand mt-8 whitespace-pre-line text-xl leading-[1.72] text-[#282438] sm:text-2xl">
            {SECRET_FRIEND_LETTER.body[lang]}
          </div>
        </div>
      )}
    </div>
  );
};
