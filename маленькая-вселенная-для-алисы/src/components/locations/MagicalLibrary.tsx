import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, Shuffle, Search, X } from 'lucide-react';
import { GENERATED_ASSETS } from '../../data/assets';
import { BOOK_CATEGORIES, BookCategoryId, LIBRARY_BOOKS, LibraryBook } from '../../data/libraryBooks';
import { getReason365, REASONS_365_RU } from '../../data/reasons365';
import { Language, UniverseState } from '../../types/universe';
import { HiddenStar } from '../HiddenStar';
import { audioEngine } from '../../lib/audioEngine';

interface MagicalLibraryProps {
  state: UniverseState;
  lang: Language;
  onBack: () => void;
  onReadBook: (bookId: string) => void;
  onFindDiscovery: (id: string) => void;
}

export const MagicalLibrary: React.FC<MagicalLibraryProps> = ({
  state,
  lang,
  onBack,
  onReadBook,
  onFindDiscovery,
}) => {
  const [category, setCategory] = useState<'all' | BookCategoryId>('all');
  const [activeBook, setActiveBook] = useState<LibraryBook | null>(null);
  const [pageIdx, setPageIdx] = useState(0);
  const [book365Open, setBook365Open] = useState(false);
  const [day365, setDay365] = useState(0);
  const [search365, setSearch365] = useState('');

  const filteredBooks = useMemo(
    () => (category === 'all' ? LIBRARY_BOOKS : LIBRARY_BOOKS.filter((b) => b.category === category)),
    [category]
  );

  const filteredReasons = useMemo(() => {
    const q = search365.trim().toLowerCase();
    if (!q) return null;
    return REASONS_365_RU.map((text, idx) => ({ idx, text })).filter((r) =>
      r.text.toLowerCase().includes(q)
    );
  }, [search365]);

  const handleOpenBook = (book: LibraryBook) => {
    audioEngine.playChime('soft', state.soundEnabled);
    setActiveBook(book);
    setPageIdx(0);
    onReadBook(book.id);
  };

  const handleOpen365 = () => {
    audioEngine.playChime('gift', state.soundEnabled);
    setBook365Open(true);
    onFindDiscovery('library_365');
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex cursor-pointer items-center gap-2 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--accent-gold)]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{lang === 'ru' ? 'Вернуться в деревню' : 'Back to village'}</span>
      </button>

      {/* Atmospheric Library Header Banner */}
      <div className="relative mb-10 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0b1124] shadow-2xl">
        <div className="relative aspect-[16/7] min-h-[220px] w-full">
          <img
            src={GENERATED_ASSETS.library}
            alt={lang === 'ru' ? 'Волшебная библиотека' : 'Magical library'}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070b17]/95 via-[#070b17]/40 to-transparent" />
          <HiddenStar
            id="star_library_lamp"
            found={state.discoveries.includes('star_library_lamp')}
            onFind={onFindDiscovery}
            lang={lang}
            className="absolute right-6 top-6 z-20"
          />
          <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-widest text-[#f3dfb3]">
                {lang === 'ru' ? 'Локация 04 · Двадцать историй' : 'Location 04 · Twenty short tales'}
              </p>
              <h1 className="font-display mt-1 text-3xl font-medium text-[#f7f3eb] sm:text-5xl">
                {lang === 'ru' ? 'Волшебная библиотека' : 'The Magical Library'}
              </h1>
            </div>
            <button
              type="button"
              onClick={handleOpen365}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#e2c27d] px-6 text-sm font-semibold text-[#111524] shadow-lg transition-transform hover:scale-[1.03] whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-4 w-4" />
              <span>{lang === 'ru' ? '«365 причин улыбаться»' : '“365 Reasons to Smile”'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setCategory('all')}
          className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
            category === 'all'
              ? 'bg-[var(--accent-gold)] text-[#111524]'
              : 'surface-card text-[var(--text-secondary)] hover:border-[var(--accent-gold)]'
          }`}
        >
          {lang === 'ru' ? `Все книги (${LIBRARY_BOOKS.length})` : `All books (${LIBRARY_BOOKS.length})`}
        </button>
        {BOOK_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategory(cat.id)}
            className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              category === cat.id
                ? 'bg-[var(--accent-gold)] text-[#111524]'
                : 'surface-card text-[var(--text-secondary)] hover:border-[var(--accent-gold)]'
            }`}
          >
            {cat.name[lang]}
          </button>
        ))}
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filteredBooks.map((book) => {
          const isRead = state.readBooks.includes(book.id);
          const catMeta = BOOK_CATEGORIES.find((c) => c.id === book.category);
          return (
            <button
              key={book.id}
              type="button"
              onClick={() => handleOpenBook(book)}
              style={{
                background: `linear-gradient(155deg, ${book.coverFrom}, ${book.coverTo})`,
              }}
              className="group relative flex aspect-[3/4] cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-[#f3dfb3]/25 p-5 text-left text-[#f7f3eb] shadow-xl transition-transform duration-200 hover:-translate-y-1 hover:border-[#f3dfb3]/60"
            >
              {/* Decorative inner foil border */}
              <div className="pointer-events-none absolute inset-2.5 rounded-lg border border-[#f3dfb3]/20" />
              <div className="relative z-10 flex items-center justify-between text-[11px] text-[#e8dfcd]/80">
                <span>{catMeta?.name[lang]}</span>
                {isRead && <span>{lang === 'ru' ? 'Прочитано' : 'Read'}</span>}
              </div>

              <div className="relative z-10 my-auto py-4 text-center">
                <svg viewBox="0 0 24 24" className="mx-auto mb-3 h-7 w-7 opacity-90" fill="none" stroke={book.accent} strokeWidth="1.5">
                  <path d="M12 2L14.5 9L21.5 12L14.5 15L12 22L9.5 15L2.5 12L9.5 9L12 2Z" />
                </svg>
                <h3 className="font-display text-balance text-2xl font-medium leading-tight">
                  {book.title[lang]}
                </h3>
              </div>

              <div className="relative z-10 text-center text-xs text-[#f3dfb3]/85">
                {lang === 'ru' ? `${book.pages.length} стр. · Открыть` : `${book.pages.length} pages · Read`}
              </div>
            </button>
          );
        })}
      </div>

      {/* Book Page-Turning Reader Modal */}
      {activeBook && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveBook(null)}
        >
          <div
            key={`${activeBook.id}-${pageIdx}`}
            onClick={(e) => e.stopPropagation()}
            className="animate-page-flip relative w-full max-w-xl rounded-2xl border border-[#e2c27d]/35 bg-[#faf6ee] p-7 text-[#252133] shadow-2xl sm:p-11"
          >
            <button
              type="button"
              onClick={() => setActiveBook(null)}
              aria-label={lang === 'ru' ? 'Закрыть' : 'Close'}
              className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#6f5220] hover:bg-[#c9a259]/15"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-xs font-medium tracking-widest text-[#9a7028]">
              {activeBook.title[lang]} · {pageIdx + 1} / {activeBook.pages.length}
            </p>

            <p className="font-display mt-7 min-h-[140px] text-2xl leading-[1.6] text-[#282438] sm:text-3xl">
              {activeBook.pages[pageIdx][lang]}
            </p>

            <div className="mt-8 flex items-center justify-between border-t border-[#c9a259]/25 pt-5">
              <button
                type="button"
                disabled={pageIdx === 0}
                onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#9a7028]/30 px-4 text-xs font-medium text-[#6f5220] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>{lang === 'ru' ? 'Назад' : 'Prev'}</span>
              </button>
              <button
                type="button"
                disabled={pageIdx >= activeBook.pages.length - 1}
                onClick={() => setPageIdx((p) => Math.min(activeBook.pages.length - 1, p + 1))}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#151d36] px-5 text-xs font-medium text-[#f7f3eb] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>{lang === 'ru' ? 'Следующая' : 'Next'}</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Special Book Modal: 365 причин улыбаться */}
      {book365Open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setBook365Open(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-fade-in-up relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#e2c27d]/40 bg-[#faf6ee] text-[#252133] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#c9a259]/25 px-6 py-5 sm:px-8">
              <div>
                <p className="text-xs font-medium tracking-widest text-[#9a7028]">
                  {lang === 'ru' ? 'Особое издание' : 'Special Edition'}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#1c1a2a] sm:text-3xl">
                  {lang === 'ru' ? '365 причин улыбаться' : '365 Reasons to Smile'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setBook365Open(false)}
                aria-label={lang === 'ru' ? 'Закрыть' : 'Close'}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#6f5220] hover:bg-[#c9a259]/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8">
              {/* Featured Day Card */}
              <div className="rounded-xl border border-[#c9a259]/30 bg-white/80 p-6 text-center">
                <p className="text-xs font-medium text-[#9a7028] tabular-nums">
                  {lang === 'ru' ? `Причина №${day365 + 1} из 365` : `Reason #${day365 + 1} of 365`}
                </p>
                <p className="font-display mt-4 text-2xl leading-relaxed text-[#252133] sm:text-3xl">
                  {getReason365(day365, lang)}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setDay365((d) => (d + 364) % 365)}
                    className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-[#9a7028]/30 px-4 text-xs font-medium text-[#6f5220]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>{lang === 'ru' ? 'Пред.' : 'Prev'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDay365(Math.floor(Math.random() * 365))}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#151d36] px-5 text-xs font-medium text-[#f7f3eb]"
                  >
                    <Shuffle className="h-3.5 w-3.5" />
                    <span>{lang === 'ru' ? 'Случайная' : 'Random'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDay365((d) => (d + 1) % 365)}
                    className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-[#9a7028]/30 px-4 text-xs font-medium text-[#6f5220]"
                  >
                    <span>{lang === 'ru' ? 'След.' : 'Next'}</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Search across all 365 */}
              <div className="relative mt-6">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a7550]" />
                <input
                  type="text"
                  value={search365}
                  onChange={(e) => setSearch365(e.target.value)}
                  placeholder={lang === 'ru' ? 'Найти причину по слову (например: снег, чай, книга)...' : 'Search all 365 reasons...'}
                  className="w-full rounded-full border border-[#c9a259]/35 bg-white/90 py-2.5 pl-10 pr-4 text-sm text-[#252133] focus:border-[#9a7028] focus:outline-none"
                />
              </div>

              <div className="mt-5 max-h-64 space-y-2 overflow-y-auto pr-1">
                {(filteredReasons ?? REASONS_365_RU.map((text, idx) => ({ idx, text })).slice(0, 365)).map((item) => (
                  <button
                    key={item.idx}
                    type="button"
                    onClick={() => setDay365(item.idx)}
                    className={`flex w-full cursor-pointer items-baseline gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                      day365 === item.idx
                        ? 'bg-[#e2c27d]/30 font-medium text-[#1c1a2a]'
                        : 'hover:bg-[#e2c27d]/15 text-[#3c364b]'
                    }`}
                  >
                    <span className="shrink-0 text-xs font-semibold text-[#9a7028] tabular-nums">
                      {item.idx + 1}.
                    </span>
                    <span>{item.text}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
