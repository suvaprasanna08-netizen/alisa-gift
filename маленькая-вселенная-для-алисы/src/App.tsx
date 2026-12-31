import React, { useCallback, useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import {
  AtmosphereMode,
  BouquetItem,
  LanternItem,
  PostcardItem,
  SavedSnowflake,
  UniverseState,
  ViewId,
  WishItem,
} from './types/universe';
import { loadUniverseState, resetUniverseProgress, saveUniverseState } from './lib/storage';
import { audioEngine } from './lib/audioEngine';
import { ALL_DISCOVERIES, CASTLE_ORNAMENTS, VILLAGE_LOCATIONS } from './data/contentData';
import { AmbientLayer } from './components/AmbientLayer';
import { OpeningLetter } from './components/OpeningLetter';
import { HeaderNav } from './components/HeaderNav';
import { VillageHub } from './components/VillageHub';
import { ChristmasCastle } from './components/locations/ChristmasCastle';
import { SnowflakeGarden } from './components/locations/SnowflakeGarden';
import { MagicalLibrary } from './components/locations/MagicalLibrary';
import { Observatory } from './components/locations/Observatory';
import { ChocolateCafe } from './components/locations/ChocolateCafe';
import { ChristmasCinema } from './components/locations/ChristmasCinema';
import { SecretGiftHouse } from './components/locations/SecretGiftHouse';
import { MemoryGarden } from './components/locations/MemoryGarden';
import { MusicRoom } from './components/locations/MusicRoom';
import { StarryRooftop } from './components/locations/StarryRooftop';
import { TwelveDoors2027 } from './components/TwelveDoors2027';
import { MiniGamesHub } from './components/MiniGamesHub';
import { ExtrasDrawer, ExtrasTab } from './components/ExtrasDrawer';
import { SecretLetterRoom } from './components/SecretLetterRoom';
import { FinalSecretLocation } from './components/FinalSecretLocation';

export default function App() {
  const [state, setState] = useState<UniverseState>(() => loadUniverseState());
  const [view, setView] = useState<ViewId>(() => (state.hasOpenedIntro ? 'village' : 'opening'));
  const [extrasOpen, setExtrasOpen] = useState(false);
  const [extrasTab, setExtrasTab] = useState<ExtrasTab>('progress');
  const [toast, setToast] = useState<string | null>(null);

  const lang = state.language;

  // Sync LocalStorage & root dark/light class
  useEffect(() => {
    saveUniverseState(state);
    if (state.atmosphere === 'night') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((cur) => (cur === msg ? null : cur));
    }, 3400);
  }, []);

  const findDiscovery = useCallback(
    (id: string) => {
      setState((prev) => {
        if (prev.discoveries.includes(id)) return prev;
        const meta = ALL_DISCOVERIES.find((d) => d.id === id);
        audioEngine.playChime('sparkle', prev.soundEnabled);
        if (meta) {
          showToast(
            prev.language === 'ru'
              ? `Находка открыта: ${meta.title.ru}`
              : `Discovery unlocked: ${meta.title.en}`
          );
        }
        return { ...prev, discoveries: [...prev.discoveries, id] };
      });
    },
    [showToast]
  );

  const navigate = useCallback((target: ViewId) => {
    setView(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (VILLAGE_LOCATIONS.some((l) => l.id === target)) {
      setState((prev) =>
        prev.visitedLocations.includes(target)
          ? prev
          : { ...prev, visitedLocations: [...prev.visitedLocations, target] }
      );
    }
  }, []);

  const handleFindKey = useCallback(() => {
    setState((prev) => {
      if (prev.secretKeyFound) return prev;
      audioEngine.playChime('win', prev.soundEnabled);
      showToast(
        prev.language === 'ru'
          ? 'Ты нашла золотой ключ! Тайная комната письма открыта.'
          : 'You found the golden key! The secret letter room is unlocked.'
      );
      return {
        ...prev,
        secretKeyFound: true,
        discoveries: prev.discoveries.includes('secret_key_found')
          ? prev.discoveries
          : [...prev.discoveries, 'secret_key_found'],
      };
    });
  }, [showToast]);

  const openExtrasTab = useCallback((tab: ExtrasTab) => {
    setExtrasTab(tab);
    setExtrasOpen(true);
  }, []);

  if (view === 'opening') {
    return (
      <>
        <AmbientLayer snowIntensity={state.snowIntensity} atmosphere="night" goldenBoost />
        <OpeningLetter
          lang={lang}
          soundEnabled={state.soundEnabled}
          onToggleLang={() => setState((p) => ({ ...p, language: p.language === 'ru' ? 'en' : 'ru' }))}
          onEnterUniverse={() => {
            setState((p) => ({ ...p, hasOpenedIntro: true }));
            setView('village');
          }}
        />
      </>
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <AmbientLayer snowIntensity={state.snowIntensity} atmosphere={state.atmosphere} />

      <HeaderNav
        currentView={view}
        lang={lang}
        onNavigate={navigate}
        onOpenExtras={() => openExtrasTab('progress')}
      />

      <main className="relative z-20">
        {view === 'village' && (
          <VillageHub
            state={state}
            lang={lang}
            onNavigate={navigate}
            onFindDiscovery={findDiscovery}
            onFindKey={handleFindKey}
          />
        )}

        {view === 'castle' && (
          <ChristmasCastle
            state={state}
            lang={lang}
            onBack={() => navigate('village')}
            onFindDiscovery={findDiscovery}
            onOpenOrnament={(id) => {
              setState((prev) => {
                const openedOrnaments = prev.openedOrnaments.includes(id)
                  ? prev.openedOrnaments
                  : [...prev.openedOrnaments, id];
                const allDone = openedOrnaments.length >= CASTLE_ORNAMENTS.length;
                return {
                  ...prev,
                  openedOrnaments,
                  discoveries:
                    allDone && !prev.discoveries.includes('castle_all_ornaments')
                      ? [...prev.discoveries, 'castle_all_ornaments']
                      : prev.discoveries,
                };
              });
            }}
            onOpenCastleLetter={() => {
              setState((prev) => ({
                ...prev,
                castleLetterOpened: true,
                discoveries: prev.discoveries.includes('castle_letter')
                  ? prev.discoveries
                  : [...prev.discoveries, 'castle_letter'],
              }));
            }}
          />
        )}

        {view === 'garden' && (
          <SnowflakeGarden
            state={state}
            lang={lang}
            onBack={() => navigate('village')}
            onFindDiscovery={findDiscovery}
            onOpenSecretDoor={() => {
              handleFindKey();
              navigate('secretLetter');
            }}
            onSaveSnowflake={(flake: SavedSnowflake) =>
              setState((p) => ({ ...p, snowflakes: [flake, ...p.snowflakes] }))
            }
            onDeleteSnowflake={(id) =>
              setState((p) => ({ ...p, snowflakes: p.snowflakes.filter((s) => s.id !== id) }))
            }
          />
        )}

        {view === 'library' && (
          <MagicalLibrary
            state={state}
            lang={lang}
            onBack={() => navigate('village')}
            onFindDiscovery={findDiscovery}
            onReadBook={(bookId) =>
              setState((p) =>
                p.readBooks.includes(bookId) ? p : { ...p, readBooks: [...p.readBooks, bookId] }
              )
            }
          />
        )}

        {view === 'observatory' && (
          <Observatory
            state={state}
            lang={lang}
            onBack={() => navigate('village')}
            onFindDiscovery={findDiscovery}
            onAddWish={(w: WishItem) => setState((p) => ({ ...p, wishes: [w, ...p.wishes] }))}
            onDeleteWish={(id) =>
              setState((p) => ({ ...p, wishes: p.wishes.filter((w) => w.id !== id) }))
            }
          />
        )}

        {view === 'cafe' && (
          <ChocolateCafe
            state={state}
            lang={lang}
            onBack={() => navigate('village')}
            onFindDiscovery={findDiscovery}
          />
        )}

        {view === 'cinema' && (
          <ChristmasCinema
            state={state}
            lang={lang}
            onBack={() => navigate('village')}
            onFindDiscovery={findDiscovery}
            onWatchStory={(id) =>
              setState((p) =>
                p.watchedStories.includes(id)
                  ? p
                  : { ...p, watchedStories: [...p.watchedStories, id] }
              )
            }
          />
        )}

        {view === 'gifts' && (
          <SecretGiftHouse
            state={state}
            lang={lang}
            onBack={() => navigate('village')}
            onFindDiscovery={findDiscovery}
            onFindKey={handleFindKey}
            onNavigate={navigate}
            onOpenExtrasTab={(t) => openExtrasTab(t)}
            onOpenGift={(id) =>
              setState((p) =>
                p.openedGifts.includes(id) ? p : { ...p, openedGifts: [...p.openedGifts, id] }
              )
            }
          />
        )}

        {view === 'memories' && (
          <MemoryGarden
            state={state}
            lang={lang}
            onBack={() => navigate('village')}
            onFindDiscovery={findDiscovery}
            onAddLantern={(l: LanternItem) =>
              setState((p) => ({ ...p, lanterns: [l, ...p.lanterns] }))
            }
            onDeleteLantern={(id) =>
              setState((p) => ({ ...p, lanterns: p.lanterns.filter((l) => l.id !== id) }))
            }
          />
        )}

        {view === 'music' && (
          <MusicRoom
            state={state}
            lang={lang}
            onBack={() => navigate('village')}
            onFindDiscovery={findDiscovery}
          />
        )}

        {view === 'rooftop' && (
          <StarryRooftop
            state={state}
            lang={lang}
            onBack={() => navigate('village')}
            onFindDiscovery={findDiscovery}
            onOpenPostcard={() => openExtrasTab('postcard')}
          />
        )}

        {view === 'doors2027' && (
          <TwelveDoors2027
            state={state}
            lang={lang}
            onBack={() => navigate('village')}
            onOpenDoor={(month) =>
              setState((prev) => {
                const openedDoors2027 = prev.openedDoors2027.includes(month)
                  ? prev.openedDoors2027
                  : [...prev.openedDoors2027, month];
                const halfway = openedDoors2027.length >= 6;
                return {
                  ...prev,
                  openedDoors2027,
                  discoveries:
                    halfway && !prev.discoveries.includes('doors_halfway')
                      ? [...prev.discoveries, 'doors_halfway']
                      : prev.discoveries,
                };
              })
            }
            onCollectSouvenir={(month) =>
              setState((prev) =>
                prev.collectedSouvenirs2027.includes(month)
                  ? prev
                  : { ...prev, collectedSouvenirs2027: [...prev.collectedSouvenirs2027, month] }
              )
            }
          />
        )}

        {view === 'games' && (
          <MiniGamesHub
            state={state}
            lang={lang}
            onBack={() => navigate('village')}
            onSaveScore={(game, score) =>
              setState((prev) => ({
                ...prev,
                gameScores: {
                  ...prev.gameScores,
                  [game]:
                    game === 'memory'
                      ? prev.gameScores.memory === 0
                        ? score
                        : Math.min(prev.gameScores.memory, score)
                      : Math.max(prev.gameScores[game], score),
                },
              }))
            }
            onSaveSnowman={(snowman) => setState((prev) => ({ ...prev, snowmanSaved: snowman }))}
          />
        )}

        {view === 'secretLetter' && (
          <SecretLetterRoom
            lang={lang}
            soundEnabled={state.soundEnabled}
            onBack={() => navigate('village')}
            onReadLetter={() =>
              setState((prev) => ({
                ...prev,
                secretLetterOpened: true,
                discoveries: prev.discoveries.includes('secret_letter_read')
                  ? prev.discoveries
                  : [...prev.discoveries, 'secret_letter_read'],
              }))
            }
          />
        )}

        {view === 'finale' && (
          <FinalSecretLocation
            lang={lang}
            soundEnabled={state.soundEnabled}
            onBack={() => navigate('village')}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      {view !== 'finale' && (
        <footer className="relative z-20 border-t border-[var(--border-subtle)] px-4 py-8 text-center text-xs text-[var(--text-muted)]">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
            <span className="font-display text-sm text-[var(--text-secondary)]">
              {lang === 'ru' ? 'Маленькая Вселенная для Алисы · 2027' : 'A Little Universe for Alisa · 2027'}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openExtrasTab('calendar')}
                className="cursor-pointer hover:text-[var(--accent-gold)]"
              >
                {lang === 'ru' ? 'Рождественский календарь' : 'Christmas calendar'}
              </button>
              <button
                type="button"
                onClick={() => openExtrasTab('bouquet')}
                className="cursor-pointer hover:text-[var(--accent-gold)]"
              >
                {lang === 'ru' ? 'Собрать букет' : 'Bouquet creator'}
              </button>
              <button
                type="button"
                onClick={() => openExtrasTab('postcard')}
                className="cursor-pointer hover:text-[var(--accent-gold)]"
              >
                {lang === 'ru' ? 'Создать открытку' : 'Postcard studio'}
              </button>
              <button
                type="button"
                onClick={() => openExtrasTab('settings')}
                className="cursor-pointer hover:text-[var(--accent-gold)]"
              >
                {lang === 'ru' ? 'Атмосфера и язык' : 'Atmosphere & language'}
              </button>
            </div>
          </div>
        </footer>
      )}

      {/* Keepsake Drawer (Progress, Advent Calendar, Bouquet, Postcard, Settings) */}
      <ExtrasDrawer
        open={extrasOpen}
        initialTab={extrasTab}
        state={state}
        lang={lang}
        onClose={() => setExtrasOpen(false)}
        onChangeTab={setExtrasTab}
        onSetAtmosphere={(mode: AtmosphereMode) => setState((p) => ({ ...p, atmosphere: mode }))}
        onSetSnow={(val) => setState((p) => ({ ...p, snowIntensity: val }))}
        onToggleLang={() => setState((p) => ({ ...p, language: p.language === 'ru' ? 'en' : 'ru' }))}
        onToggleSound={() => setState((p) => ({ ...p, soundEnabled: !p.soundEnabled }))}
        onOpenAdventDay={(day) =>
          setState((p) =>
            p.openedAdventDays.includes(day)
              ? p
              : { ...p, openedAdventDays: [...p.openedAdventDays, day] }
          )
        }
        onSaveBouquet={(b: BouquetItem) => setState((p) => ({ ...p, bouquets: [b, ...p.bouquets] }))}
        onSavePostcard={(pc: PostcardItem) =>
          setState((p) => ({ ...p, postcards: [pc, ...p.postcards] }))
        }
        onResetAll={() => {
          const fresh = resetUniverseProgress();
          setState(fresh);
          setExtrasOpen(false);
          setView('opening');
        }}
      />

      {/* Discovery Toast */}
      {toast && (
        <div
          role="status"
          className="animate-fade-in-up fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-[#e2c27d]/60 bg-[#0d1429]/95 px-5 py-3 text-xs font-medium text-[#f3dfb3] shadow-2xl backdrop-blur-xl"
        >
          <Sparkles className="h-4 w-4 shrink-0" />
          <span className="whitespace-nowrap">{toast}</span>
        </div>
      )}
    </div>
  );
}
