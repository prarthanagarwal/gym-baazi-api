import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import qr from '../assets/qr.svg';
import muscles from '../assets/muscles.webp';
import today from '../assets/today.webp';
import Plate, { type Face } from '../components/Plate';
import RollingPlate from '../components/RollingPlate';
import { bar, eachSide, paint } from '../lib/plates';
import { appStore } from '../lib/links';

const clips = import.meta.glob<string>('../assets/deadlift-*.{mp4,webp}', { eager: true, import: 'default', query: '?url' });
const clip = (name: string, type: string) => clips[`../assets/deadlift-${name}.${type}`];

const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const useCalm = () => useSyncExternalStore(
  (change) => {
    calm.addEventListener('change', change);
    return () => calm.removeEventListener('change', change);
  },
  () => calm.matches,
);

type Paint = keyof typeof paint;
type Day = 'Mon' | 'Tue' | 'Thu' | 'Fri';
const workouts: Record<Day, { name: string; minutes: number }> = {
  Mon: { name: 'Push Day', minutes: 45 },
  Tue: { name: 'Pull Day', minutes: 45 },
  Thu: { name: 'Leg Day', minutes: 50 },
  Fri: { name: 'Upper Body', minutes: 45 },
};
const week = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const heading = 'text-[clamp(2.75rem,6vw,6rem)]';

export default function Home() {
  const still = useCalm();
  const [reached, setReached] = useState<string[]>([]);
  const [day, setDay] = useState<Day>('Mon');
  const [colors, setColors] = useState<Record<Day, Paint>>({ Mon: 'Red', Tue: 'Blue', Thu: 'Green', Fri: 'Purple' });
  const [kg, setKg] = useState(105);
  const [rest, setRest] = useState(120);
  const [paused, setPaused] = useState(false);
  const [wrong, setWrong] = useState(true);

  const has = (name: string) => still || reached.includes(name);
  const resting = has('rest') && !paused && rest > 0;
  useEffect(() => {
    if (!resting) return;
    const tick = setInterval(() => setRest((left) => left - 1), 1000);
    return () => clearInterval(tick);
  }, [resting]);

  const clock = `${Math.floor(rest / 60)}:${String(rest % 60).padStart(2, '0')}`;
  const color = (of: Day) => paint[colors[of]];
  const faces: Record<string, Face> = {
    top: { color: paint.Blue, top: 'PULL DAY', bottom: '5 LIFTS, 45 MIN', tilt: 62 },
    plan: { color: color(day), top: workouts[day].name.toUpperCase(), bottom: `5 LIFTS, ${workouts[day].minutes} MIN` },
    lift: { color: paint.Red },
    rest: { color: color('Thu'), top: 'REST', bottom: 'ROMANIAN DEADLIFT, SET 2 NEXT', hub: clock, ring: rest / 120 },
    form: { color: wrong ? paint.Red : paint.Green, top: wrong ? 'WRONG' : 'RIGHT' },
    progress: { color: color('Mon'), hub: '28', ring: 1 },
    muscles: { color: paint.Purple, top: 'LAST 7 DAYS', bottom: 'SETS PER MUSCLE', picture: muscles },
    get: { color: paint.Red, top: 'GYMBAAZI', bottom: 'SCAN WITH YOUR IPHONE', code: qr },
  };
  /** Where the rolling plate rests. It leaves one behind in the calendar. Without motion, every stop has its own. */
  const stop = (name: string, className: string) => (
    <div data-stop={name} className={`aspect-square ${className}`}>
      {(still ? name !== 'lift' : name === 'progress' && has(name)) && (
        <div style={{ rotate: `${faces[name].tilt ?? 0}deg` }}><Plate {...faces[name]} /></div>
      )}
    </div>
  );

  const side = has('lift') ? eachSide(kg) : [];
  const groups = [...new Set(eachSide(kg))].map((plate) => ({ ...plate, count: eachSide(kg).filter((one) => one === plate).length }));

  return (
    <div className="relative isolate overflow-x-clip">
      {!still && (
        <RollingPlate
          faces={faces}
          edge="lift"
          onReach={(name) => setReached((all) => (all.includes(name) ? all : [...all, name]))}
        />
      )}

      <section className="pad relative flex min-h-[max(100svh,40rem)] flex-col overflow-clip bg-red pt-28 lg:pt-36">
        <h1 className="relative z-[2] text-[clamp(3.5rem,8.7vw,8.75rem)] leading-[0.98]">
          Your<br />workout,<br />on a<br />plate
        </h1>
        <div className="relative z-[3] mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mb-12 lg:mt-auto">
          <a href={appStore} className="button-now">Get the app</a>
          <p className="text-xl font-semibold">Open it. Press Start. Lift.</p>
        </div>
        {stop('top', 'absolute -right-[34vw] top-[24rem] w-[118vw] lg:-right-[23vw] lg:top-[7.5vw] lg:w-[74vw]')}
        <img
          src={today}
          alt="The GymBaazi app on Monday: a red Push Day plate with a yellow Start button in the middle"
          width="780"
          height="1695"
          className="relative z-[2] -mb-24 mt-12 w-[62vw] max-w-80 -rotate-6 self-center rounded-[14%/6.5%] border-[0.55rem] border-black bg-floor shadow-[0_1.6rem_3rem_rgb(0_0_0/0.45)] outline outline-2 outline-raised lg:absolute lg:right-[11vw] lg:top-28 lg:m-0 lg:w-[30vw] lg:max-w-[27rem]"
        />
      </section>

      <div>
        <Split
          id="plan"
          className="floor"
          title="Give every day a color"
          text="Push, pull, legs, or your own plan. The color stays with the workout, on every screen."
          art={stop('plan', 'mx-auto w-[min(88vw,30rem)] lg:mx-0 lg:w-[min(44vw,82svh)]')}
        >
          <div className="flex justify-between gap-1 sm:justify-start sm:gap-5" role="group" aria-label="Day">
            {week.map((name) => name in workouts ? (
              <button
                key={name}
                type="button"
                aria-pressed={day === name}
                onClick={() => setDay(name as Day)}
                className="group grid min-w-11 justify-items-center gap-2 rounded-xl py-1 font-semibold"
              >
                {name}
                <span
                  className="size-10 rounded-full border-4 bg-[#1C1D21] transition-colors group-hover:bg-raised group-aria-pressed:ring-4 group-aria-pressed:ring-yellow"
                  style={{ borderColor: color(name as Day), background: day === name ? color(name as Day) : undefined }}
                />
              </button>
            ) : (
              <span key={name} className="grid min-w-6 justify-items-center gap-2 py-1 text-steel sm:min-w-11">
                {name}
                <span className="grid size-10 place-items-center"><span className="size-2 rounded-full bg-steel-dark" /></span>
              </span>
            ))}
          </div>
          <div className="mt-6 flex w-fit gap-1 rounded-[28px] bg-card p-2 sm:gap-2" role="group" aria-label={`Color of ${workouts[day].name}`}>
            {(Object.keys(paint) as Paint[]).map((name) => (
              <button
                key={name}
                type="button"
                aria-label={name}
                aria-pressed={colors[day] === name}
                onClick={() => setColors({ ...colors, [day]: name })}
                className="grid size-12 place-items-center rounded-[20px] hover:bg-raised aria-pressed:bg-chalk"
              >
                <span className="grid size-8 place-items-center rounded-full" style={{ background: paint[name] }}>
                  <span className="size-3 rounded-full bg-steel" />
                </span>
              </button>
            ))}
          </div>
        </Split>

        <section id="lift" className="relative flex min-h-svh flex-col justify-between gap-8 overflow-x-clip bg-purple py-12 lg:py-16">
          <div className="pad relative z-[2] grid items-end gap-5 lg:grid-cols-[3fr_2fr]">
            <h2 className={heading}>Log a set in one tap</h2>
            <p className="max-w-[34ch] text-xl lg:text-2xl">Last time’s weight is already in, and the bar shows which plates to load. In kg or&nbsp;lb.</p>
          </div>

          <div className="bar relative flex h-[calc(128*var(--u))] items-center" aria-hidden="true">
            <div className="absolute left-0 h-[calc(12*var(--u))] w-[24vw] bg-steel !animate-none" />
            <div className="absolute left-[24vw] h-[calc(14*var(--u))] w-[62vw] rounded-r-[calc(3*var(--u))] bg-steel-dark !animate-none" />
            <div className="relative ml-[24vw] h-[calc(30*var(--u))] w-[calc(10*var(--u))] rounded-[calc(3*var(--u))] bg-steel-dark !animate-none">
              {stop('lift', 'absolute left-[calc(24.8*var(--u))] top-1/2 w-[calc(128*var(--u))] -translate-x-1/2 -translate-y-1/2')}
            </div>
            {side.map((plate, index) => (
              <div
                key={`${plate.weight}-${side.indexOf(plate) - index}`}
                className={`relative ml-[calc(2*var(--u))] shrink-0 rounded-[calc(6*var(--u))] border-[length:calc(1.5*var(--u))] border-black/30 ${index ? '' : '!animate-none'}`}
                style={{
                  background: plate.color,
                  width: `calc(${plate.height * 0.2} * var(--u))`,
                  height: `calc(${plate.height} * var(--u))`,
                  animationDelay: `${index * 90}ms`,
                }}
              />
            ))}
          </div>

          <div className="pad relative z-[2] flex flex-wrap items-center gap-x-10 gap-y-4 lg:flex-nowrap lg:gap-x-8">
            <p className="big min-w-[3.6em] shrink-0 whitespace-nowrap text-[clamp(4rem,8vw,7.5rem)] tabular-nums" aria-live="polite">
              {kg}<span className="ml-2 text-[0.42em]">kg</span>
            </p>
            <div className="flex shrink-0 gap-2 rounded-[28px] bg-black/25 p-2">
              <button type="button" className="button bg-ink hover:bg-raised disabled:opacity-50" disabled={kg <= bar} onClick={() => setKg(kg - 2.5)}>−2.5</button>
              <button type="button" className="button bg-ink hover:bg-raised disabled:opacity-50" disabled={kg >= 260} onClick={() => setKg(kg + 2.5)}>+2.5</button>
            </div>
            <div className="flex min-h-11 flex-wrap items-center gap-2 text-lg font-bold">
              <p className="w-full">Romanian Deadlift</p>
              {groups.length ? 'Each side' : 'Just the bar'}
              {groups.map(({ weight, color: fill, count }) => (
                <span
                  key={weight}
                  className={`rounded-full border-2 border-black/30 px-4 py-1.5 ${fill === paint.Red || fill === paint.Blue || fill === paint.Green ? '' : 'text-ink'}`}
                  style={{ background: fill }}
                >
                  {count > 1 && `${count} × `}{weight}
                </span>
              ))}
            </div>
            <button
              type="button"
              className="button-now w-full shrink-0 lg:ml-auto lg:w-auto lg:px-10"
              onClick={() => {
                setRest(120);
                setPaused(false);
                document.getElementById('rest')!.scrollIntoView();
              }}
            >
              Log set 1
            </button>
          </div>
        </section>

        <Split
          id="rest"
          className="bg-blue"
          title="Rest starts by itself"
          text="The timer stays on your Lock Screen, so the phone can stay in your pocket."
          artRight
          art={stop('rest', 'mx-auto w-[min(92vw,30rem)] lg:mx-0 lg:-mr-[12vw] lg:w-[min(56vw,104svh)]')}
        >
          <div className="flex max-w-md items-center gap-5 rounded-[28px] bg-ink p-4 pr-6">
            <div className="size-20 shrink-0"><Plate color={color('Thu')} ring={rest / 120} /></div>
            <div role="timer" aria-label="Rest left">
              <p className="big text-5xl tabular-nums">{clock}</p>
              <p className="mt-1 font-semibold">Set 2: {kg} kg for 10</p>
            </div>
          </div>
          <div className="mt-4 flex gap-3">
            <button type="button" className="button-dark disabled:opacity-50" disabled={!rest} onClick={() => setPaused(!paused)}>{paused ? 'Go on' : 'Pause'}</button>
            <button type="button" className="button-dark" onClick={() => { setRest(120); setPaused(false); }}>Restart</button>
          </div>
        </Split>

        <Form still={still} wrong={wrong} setWrong={setWrong} plate={stop('form', 'absolute -left-[9%] -top-[26%] w-[72%] lg:-left-[16%] lg:-top-[26%] lg:w-[78%]')} />

        <section id="progress" className="floor-light relative flex min-h-svh flex-col justify-center gap-10 py-20 lg:py-14">
          <div className="pad relative z-[2] grid items-end gap-5 lg:grid-cols-[3fr_2fr]">
            <h2 className={heading}>See every day you trained</h2>
            <p className="max-w-[34ch] text-xl lg:text-2xl">Every plate is a workout you finished. This sample December has {has('progress') ? 16 : 15}.</p>
          </div>
          <div className="pad grid grid-cols-7 justify-items-center gap-y-2 text-lg font-bold lg:text-2xl">
            {week.map((name) => <span key={name} className="text-base lg:text-xl">{name}</span>)}
            <span className="col-span-2" />
            {Array.from({ length: 31 }, (_, index) => {
              const date = index + 1;
              const name = week[(date + 1) % 7];
              const cell = 'grid aspect-square w-[min(11.5vw,9.2svh,6.5rem)] place-items-center';
              if (date === 28) return <div key={date}>{stop('progress', cell)}</div>;
              if (!(name in workouts)) return <span key={date} className={cell}>{date}</span>;
              if (date > 28) {
                return (
                  <span key={date} className={cell}>
                    <span className="grid size-[92%] place-items-center rounded-full border-[0.4rem]" style={{ borderColor: color(name as Day) }}>{date}</span>
                  </span>
                );
              }
              return <div key={date} className={cell}><Plate color={color(name as Day)} hub={String(date)} /></div>;
            })}
          </div>
        </section>

        <Split
          id="muscles"
          className="bg-green max-lg:pb-32"
          title="Find the muscle you skipped"
          text="Every set you log colors the muscles it worked. What stays gray is next."
          art={stop('muscles', 'mx-auto w-[min(92vw,34rem)] lg:mx-0 lg:-ml-[9vw] lg:w-[min(50vw,104svh)]')}
        >
          <div className="w-fit rounded-[28px] bg-ink px-5 py-5 lg:px-6">
            <p className="big flex justify-between gap-6 text-2xl lg:text-3xl"><span>Obliques</span><span>0 sets</span></p>
            <dl className="mt-4 flex gap-3 text-base font-bold lg:gap-5 lg:text-lg">
              {[['#4A4D56', '0'], ['#70383A', '1–2'], ['#9C3431', '3–5'], ['#C9322B', '6–9'], ['#FF5247', '10+']].map(([fill, sets]) => (
                <div key={sets} className="flex items-center gap-1.5">
                  <dt className="size-4 rounded-full lg:size-5" style={{ background: fill }} />
                  <dd>{sets}<span className="sr-only"> sets</span></dd>
                </div>
              ))}
            </dl>
          </div>
        </Split>

        {/* Stays at the bottom of a phone from the first section after the top to the last one before the end. */}
        <div className="sticky bottom-3 z-[4] mx-5 -mt-[4.5rem] mb-3 flex items-center justify-between rounded-[30px] bg-card p-1.5 pl-5 max-[359px]:mx-2 shadow-[0_0.6rem_1.6rem_rgb(0_0_0/0.45)] lg:hidden">
          <p className="big text-lg">GymBaazi</p>
          <a href={appStore} className="button-now min-h-12 whitespace-nowrap px-5 text-base">Get the app</a>
        </div>
      </div>

      <Split
        id="get"
        className="overflow-y-clip bg-yellow text-ink [--ring:#141518] max-lg:[&>:nth-child(2)]:order-last max-lg:[&>:nth-child(2)]:mb-28"
        title={<>No ads.<br /><span className="whitespace-nowrap">No account.</span></>}
        text="Your logs stay on your device. Everything works without a connection."
        artRight
        art={(
          <div className="relative">
            <div className="plate-shadow absolute -bottom-[62%] -left-[34%] w-[86%] rounded-full"><Plate color={paint.Blue} /></div>
            <div className="plate-shadow absolute -bottom-[70%] left-[30%] w-[80%] rounded-full"><Plate color={paint.Green} /></div>
            <div className="plate-shadow absolute -right-[42%] bottom-[2%] w-[70%] rounded-full"><Plate color={paint.Purple} /></div>
            {stop('get', 'relative mx-auto w-[min(78vw,26rem)] lg:w-[min(42vw,74svh)]')}
          </div>
        )}
      >
        <a href={appStore} className="button-dark min-h-[4.5rem] px-10 text-2xl">Get the app</a>
      </Split>
    </div>
  );
}

/** Words on one side, one big object on the other. */
function Split({ id, className, title, text, art, artRight, children }: {
  id: string;
  className: string;
  title: ReactNode;
  text: string;
  art: ReactNode;
  artRight?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`pad relative grid min-h-svh content-center items-center gap-x-[5vw] gap-y-10 overflow-x-clip py-20 lg:grid-rows-[auto_auto] ${artRight ? 'lg:grid-cols-[1fr_auto]' : 'lg:grid-cols-[auto_1fr]'} ${className}`}
    >
      <div className="relative z-[2] lg:self-end">
        <h2 className={heading}>{title}</h2>
        <p className="mt-5 max-w-[36ch] text-xl lg:text-2xl">{text}</p>
      </div>
      <div className={`lg:row-span-2 lg:row-start-1 ${artRight ? 'lg:col-start-2' : 'lg:col-start-1'}`}>{art}</div>
      <div className="relative z-[2] lg:self-start">{children}</div>
    </section>
  );
}

function Form({ still, wrong, setWrong, plate }: {
  still: boolean;
  wrong: boolean;
  setWrong: (wrong: boolean) => void;
  plate: ReactNode;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [body, setBody] = useState('male');
  const [seen, setSeen] = useState(false);
  const [paused, setPaused] = useState(still);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting));
    observer.observe(stage.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    for (const video of stage.current!.querySelectorAll('video')) {
      if (!seen || paused) video.pause();
      // A phone saving power does not play on its own.
      else video.play().catch((error) => { if (error.name === 'NotAllowedError') setPaused(true); });
    }
  }, [seen, paused, body]);

  const swap = () => {
    // Both clips are the same rep, so the other one takes over where this one is.
    const [bad, good] = stage.current!.querySelectorAll('video');
    if (wrong) good.currentTime = bad.currentTime;
    else bad.currentTime = good.currentTime;
    setWrong(!wrong);
  };

  return (
    <Split
      id="form"
      className="floor"
      title="See the mistake, then the fix"
      text="703 exercises move in 3D, on a male and a female body. They show the slips to watch out for, and they work offline."
      art={(
        <div className="relative mt-[23vw] lg:mt-[9vw]">
          {plate}
          <div ref={stage} className="relative z-[2] aspect-[740/678] overflow-hidden rounded-[28px] bg-card shadow-[0_1.6rem_3rem_rgb(0_0_0/0.45)] lg:w-[min(42vw,76svh)]">
            {['wrong', 'right'].map((way) => (
              <video
                key={body + way}
                src={clip(`${body}-${way}`, 'mp4')}
                poster={clip(`${body}-${way}`, 'webp')}
                aria-label={`A ${body} body does a deadlift ${way === 'wrong' ? 'with a rounded back, marked red' : 'with a flat back, marked green'}`}
                aria-hidden={wrong !== (way === 'wrong')}
                className={`absolute inset-0 size-full scale-[1.02] object-cover ${wrong === (way === 'wrong') ? '' : 'opacity-0'}`}
                muted
                loop
                playsInline
                preload="none"
              />
            ))}
            <button type="button" aria-label={paused ? 'Play video' : 'Pause video'} className="absolute right-4 top-4 min-h-11 rounded-full bg-raised px-5 font-bold hover:bg-steel hover:text-ink" onClick={() => setPaused(!paused)}>
              {paused ? 'Play' : 'Pause'}
            </button>
          </div>
        </div>
      )}
    >
      <div className="flex max-w-md rounded-[26px] bg-raised p-1.5" role="group" aria-label="Body">
        {['male', 'female'].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={body === name}
            onClick={() => setBody(name)}
            className="min-h-11 flex-1 rounded-[20px] font-bold capitalize hover:bg-white/10 aria-pressed:bg-chalk aria-pressed:text-ink"
          >
            {name}
          </button>
        ))}
      </div>
      <h3 className="mb-3 mt-7 text-xl">Watch out for</h3>
      <div className={`flex max-w-md items-center justify-between gap-3 rounded-[28px] p-2 pl-6 font-bold transition-colors ${wrong ? 'bg-red' : 'bg-green'}`}>
        <span>{wrong ? 'Back rounds' : 'Back stays flat'}</span>
        <button type="button" onClick={swap} className="button-now px-5 text-base sm:text-lg">{wrong ? 'Show it right' : 'Show it wrong'}</button>
      </div>
    </Split>
  );
}
