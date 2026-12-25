import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const assetPathPrefix = `${import.meta.env.BASE_URL}assets`
const icons = {
  back: 'dd73059ac96dc743.svg',
  threadMore: 'f8c36cfcf94a4049.svg',
  threadMoreActive: '67434d625708bbd9.svg',
  reply: '4093a375175e2c22.svg',
  quote: '660b77911d8c2326.svg',
  forward: '14fabd0c7522dbb1.svg',
  send: '36abb899cd29c0cc.svg',
  recordingDot: 'a9d4b002036dd37e.svg',
  lockedDot: '8d10a75a29d9f34b.svg',
  cancelSwipe: 'e213b64d66a8be65.svg',
  recordingButton: 'f0bd5defa703ca61.svg',
  recordingButtonVideo: 'recordingButtonVideo.svg',
  lock: '70791f78e037f7f8.svg',
  swipeUp: '9acbd3925b6c05ff.svg',
  trash: '2b0ba2b95907660f.svg',
  audioPlay: '2959e8dff96f4bea.svg',
  stop: '0e189f27872ee82f.svg',
  camera: 'd986e9b66b9d9dd3.svg',
  videoPlay: '38e346bf7624440d.svg',
  videoPause: 'efd91192f4438a17.svg',
  close: '91773954f325f909.svg',
  videoToast: '8c0b2277467aed0c.svg',
  videoToastPlay: 'a0a4417fb0e8352f.svg',
  composerCircle: '0550f816ad5c1166.svg',
  paperclip: '21b09b2df4a4eca8.svg',
  sticker: 'a9e809c8c4a15f52.svg',
  mic: '715a0036c13ddde2.svg',
  flyingMic: '4ded07d17cb38bbe.svg',
  magnifier: 'd0f55b609eedd2f2.svg',
  next: 'bc9b82a212c67443.svg',
  open: 'da9bbb198226d000.svg',
  heart: 'b0a65a821c133df5.svg',
  comment: 'd48dca3717b50f68.svg',
  more: '24a35eee2733a79c.svg',
  moreActive: 'a03f57692686f0ec.svg',
  pinMark: '1d0e6d01a0b75aa3.svg',
  notificationMark: 'ca0b12d9d9450600.svg',
  pin: 'e080b235c7e925f9.svg',
  bell: '15ff5b9dec30fd51.svg',
  off: '256e2bde02ea849b.svg',
  on: '5f721b855ab059a7.svg',
  home: 'f115380fb946b33c.svg',
  search: '4d443cefbaaa9f16.svg',
  reel: '6408f34d45e887d9.svg',
  apps: '20f2b7366fd67fb9.svg',
}

const news = [
  ['104998f8d3958f9c.png', 'Альфа-Банк смог сделать, что-то большое, и превратил это в праздник'],
  ['d06eade499dfc835.png', 'Спортивный марафон, участвуйте\nв течении года во всех соревнованиях Альфа-Банка и получайте призы'],
  ['2b3bc61295e5d8f4.png', 'Теперь вам доступен оплачиваемый отгул на 1 сентября, для отправки ребё...'],
] as const

const topics = [
  { id: 0, title: 'Как выбрать весло для долгих прогулок на сапе', likes: 486, replies: 2, unread: 1, date: 0 },
  { id: 1, title: 'Как держать равновесие на сапе в ветреную погоду: как поставить ноги и грести против ветра', likes: 127, replies: 18, unread: 4, date: 1 },
  { id: 2, title: 'Что взять с собой на первую прогулку на сапе', likes: 94, replies: 11, unread: 0, date: 2 },
  { id: 3, title: 'Где покататься на сапе в выходные? Делимся маршрутами без сильного течения', likes: 63, replies: 27, unread: 7, date: 1 },
  { id: 4, title: 'Как хранить надувной сап зимой: сдуть полностью или оставить немного воздуха?', likes: 38, replies: 9, unread: 2, date: 1 },
]
const allTopics = [0, 1, 3, 4, 2].map(id => topics[id])
const threadCopy = [
  ['Какое весло легче?', 'Есть смысл брать разборное для долгих прогулок?', 'Сравни вес нескольких моделей прямо в магазине.', 'И проверь, удобно ли тебе держать рукоятку.'],
  ['На порывах ветра начинаю раскачиваться. Как держать баланс?', 'А если ветер усиливается на середине маршрута?', 'Слегка согни колени и смотри вперёд, а не на нос доски.', 'Если стало неустойчиво, опустись на колени и возвращайся к берегу.'],
  ['Собираюсь на первую прогулку. Что точно нужно взять?', 'Телефон можно убрать в обычный рюкзак?', 'Возьми спасжилет, воду и защиту от солнца.', 'Для телефона лучше гермочехол. Проверь прогноз и заранее сообщи близким маршрут.'],
  ['Ищу спокойный маршрут на выходные, желательно без течения.', 'Хочется уложиться примерно в час.', 'Для начала подойдёт озеро или защищённая бухта, где разрешён выход на воду.', 'Держись ближе к берегу и проверь прогноз: даже на озере ветер может усилиться.'],
  ['Где храните сап зимой и нужно ли полностью его сдувать?', 'Можно оставить в чехле до весны?', 'Сначала промой и полностью высуши доску.', 'Дальше ориентируйся на инструкцию производителя. Чехол держи в сухом месте без резких перепадов температуры.'],
] as const
const threadHistory = [
  ['Смотрю на алюминий и карбон. Разница сильно чувствуется?', 'На длинной прогулке вес заметнее, особенно если гребёшь без остановок.', 'Я часто вожу доску в поезде. Цельное точно не поместится.', 'Тогда попробуй трёхсекционное. В магазине проверь, нет ли люфта в соединениях.', 'А лопасть лучше брать побольше?', 'Для спокойного темпа начни со средней. Если есть прокат, возьми две модели на пробу.'],
  ['Вчера на озере ветер усилился уже после старта.', 'На будущее проверь не только скорость ветра, но и порывы на всё время прогулки.', 'На что смотреть, если на воде уже появилась рябь?', 'Если ветер сносит от берега, не продолжай маршрут. Выбирай ближайший безопасный выход.', 'Попробую в следующий раз потренироваться ближе к берегу.', 'Хороший план. Для тренировки выбери спокойный день и возьми напарника.'],
  ['Я взял воду и гермочехол. Нужна ли ещё сменная одежда?', 'Сухая футболка и полотенце пригодятся после прогулки. Их можно оставить на берегу.', 'А как закрепить воду на доске?', 'Используй багажную сетку, если она есть, чтобы бутылка не укатилась при наклоне.', 'На первый раз планирую всего полчаса.', 'Отлично. Оставь время на настройку доски и не уходи далеко от места старта.'],
  ['Кто-нибудь стартовал со стороны парка?', 'Там есть пологий берег, но перед выездом проверь, открыт ли доступ к воде.', 'Утром там спокойнее, чем вечером?', 'Часто да, но лучше ориентироваться на прогноз для конкретного дня.', 'Тогда начнём с короткого круга вдоль берега.', 'Отметьте место выхода заранее и оставьте запас времени на обратный путь.'],
  ['После последней прогулки на доске остался песок.', 'Смой его пресной водой и дай доске высохнуть с обеих сторон.', 'Подойдёт отапливаемая кладовка?', 'Да, если сухо и доска не лежит вплотную к батарее.', 'Куда убрать весло и плавник?', 'Высуши их отдельно. Плавник можно положить в карман чехла, чтобы он не давил на доску.'],
] as const
const filters = ['Все', 'Непрочитанные', 'Активные'] as const
type Filter = typeof filters[number]

const events = [
  ['68430222dedf7ea3.png', 'Создаем суперапп Альфа-Банка', '11 сентября 19:00 – 20:30', 'БУДЕТ ЭФИР'],
  ['acc3db927de792d7.png', 'Соревнование по спортивному хакингу Capture The Flag', '13 сентября 00:00 – 00:00', 'OFFLINE'],
  ['d8dcfe6acbea9a8e.png', 'Встреча с экспертом по кибербезопасности — не пропустите!', '27.04.2025', 'БУДЕТ ЭФИР'],
  ['94d8d08773b19fbe.png', 'Новый МУЗ.ЛИТ, гость Антоха MC', 'YouTube, новая серия 24.05', 'ONLINE'],
  ['671c5f70d37e2d16.png', 'Альфа-Банк взял шефвство над некоторыми приютами для животных', '27.04.2025, в 14:00', 'OFFLINE'],
  ['932a080a6c9be954.png', 'Презентация нового бургера\nот Альфы', '27.04.2025', 'OFFLINE'],
] as const

const medium = 'font-alfa-medium font-medium'
const sf = 'font-sf-text'
const target = "relative after:absolute after:top-1/2 after:left-1/2 after:h-11 after:min-w-11 after:w-full after:-translate-1/2 after:content-['']"

function Image({ file, className = '' }: { file: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span aria-hidden="true" className={`grid place-items-center bg-[#29292c] text-[12px] text-muted ${className}`}>{file.endsWith('.svg') ? '·' : 'Нет фото'}</span>
  return <img alt="" className={className} src={`${assetPathPrefix}/${file}`} onError={() => setFailed(true)} draggable={false} />
}

function Icon({ name, className = '' }: { name: keyof typeof icons; className?: string }) {
  return <Image key={name} file={icons[name]} className={`block max-w-none shrink-0 ${className}`} />
}

function SectionTitle({ title, onAll }: { title: string; onAll: () => void }) {
  return (
    <header className="mb-6 flex items-center justify-between gap-2">
      <h2 className={`${medium} text-[16px]/5 tracking-[0.17px]`}>{title}</h2>
      <button className={`${medium} ${target} flex shrink-0 items-center gap-1.5 text-[14px]/5 tracking-[0.07px]`} onClick={onAll} aria-label={`${title}: все`}>
        Все <Icon name="next" />
      </button>
    </header>
  )
}

function NewsCard({ item, onOpen }: { item: typeof news[number]; onOpen: () => void }) {
  return (
    <article className="w-[calc(100%-8px)] max-w-[320px] shrink-0 snap-start">
      <div className="relative h-[38px]">
        <div className="absolute bottom-0 h-[240px] w-full overflow-hidden rounded-2xl">
          <Image file={item[0]} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent from-[28.279%] to-black/50" />
        </div>
        <button aria-label={`Читать: ${item[1]}`} onClick={onOpen} className="absolute right-4 bottom-4 grid h-11 w-12 place-items-center rounded-full bg-[#04041578] backdrop-blur-[40px]">
          <Icon name="open" />
        </button>
      </div>
      <div className="mt-2 flex min-h-[22px] flex-wrap items-center justify-between gap-x-1 text-[13px]/4 text-muted">
        <span className="flex items-center gap-1">25 ноября <span className={`${sf} text-[14px]/[18px]`}>•</span> Маркетинг</span>
        <span className="flex gap-2"><span className="flex gap-1"><Icon name="heart" />529</span><span className="flex gap-1"><Icon name="comment" />21</span></span>
      </div>
      <button onClick={onOpen} className="mt-2 block min-h-11 w-full whitespace-pre-line py-0.5 text-left font-alfa-bold text-[14px]/5 font-bold tracking-[0.47px]">{item[1]}</button>
    </article>
  )
}

function EventList({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <div className="grid gap-4">
      {events.map(([file, title, time, status], index) => (
        <button key={file} onClick={() => onOpen(index)} className={`flex min-w-0 items-start gap-4 rounded-2xl text-left ${sf}`}>
          <Image file={file} className="size-24 shrink-0 rounded-2xl object-cover" />
          <span className="flex min-w-0 flex-col items-start">
            <span className={`mt-0.5 rounded-md px-2 py-0.5 font-sf-bold text-[11px]/4 font-bold ${status === 'БУДЕТ ЭФИР' ? 'bg-[#293044] text-[#4a9dfc]' : status === 'ONLINE' ? 'bg-[#ff4837] text-[#030306]' : 'bg-panel'}`}>{status}</span>
            <span className="mt-2 whitespace-pre-line py-0.5 text-[14px]/[18px]">{title}</span>
            <span className="py-0.5 text-[14px]/5 text-muted">{time}</span>
          </span>
        </button>
      ))}
    </div>
  )
}

type Surface = { kind: 'events' } | { kind: 'event' | 'news'; index: number }
type TopicState = { pinned: boolean; notifications: boolean; liked: boolean }
const initialTopic = { pinned: false, notifications: false, liked: false }

function NotificationMark({ enabled }: { enabled: boolean }) {
  return enabled ? <span role="img" aria-label="Уведомления включены"><Icon name="notificationMark" /></span> : null
}

function SwitchRow({ icon, label, checked, onToggle }: { icon: 'pin' | 'bell'; label: string; checked: boolean; onToggle: () => void }) {
  return (
    <button role="switch" aria-checked={checked} className={`flex h-12 w-full items-center gap-3 rounded-full bg-[#262629] px-4 text-left ${medium} text-[14px]/5 tracking-[0.04px] hover:bg-[#2c2c30]`} onClick={onToggle}>
      <Icon name={icon} /><span className="flex-1">{label}</span><Icon name={checked ? 'on' : 'off'} />
    </button>
  )
}

function DetailDialog({ children, title, onClose }: { children: ReactNode; title: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [])
  return (
    <dialog ref={dialog} aria-labelledby="detail-title" onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) onClose() }} className="m-auto max-h-[min(85dvh,713px)] w-[calc(100%-32px)] max-w-[328px] rounded-3xl bg-panel p-0 text-ink backdrop:bg-black/60">
      <div className="p-5">
        <header className="mb-4 flex items-center justify-between gap-3">
          <h2 id="detail-title" className={`${medium} text-[18px]/6`}>{title}</h2>
          <button autoFocus aria-label="Закрыть" onClick={onClose} className="grid size-11 shrink-0 place-items-center rounded-full bg-[#262629] text-2xl hover:bg-[#353538]">×</button>
        </header>
        {children}
      </div>
    </dialog>
  )
}

function Toolbar({ onHome }: { onHome: () => void }) {
  const slot = 'grid h-12 w-12 min-w-0 place-items-center'
  return (
    <div className="col-start-1 row-start-1 z-10 mb-[max(32px,env(safe-area-inset-bottom))] flex h-16 max-w-full items-center gap-1 self-end justify-self-center rounded-full border border-[#29292c] bg-black/60 px-2 backdrop-blur-[3px] min-[335px]:gap-2 min-[335px]:px-3" aria-label="Панель сообщества" role="group">
      <button className={`${slot} min-w-11 rounded-full transition-colors duration-200 hover:bg-white/10`} aria-label="К началу ленты" onClick={onHome}><Icon name="home" /></button>
      <span className={slot} aria-hidden="true"><Icon name="search" /></span>
      <span className="relative h-[53px] w-[55px] shrink-0 overflow-hidden rounded-[33px]" aria-hidden="true">
        <Image file="f7f364f1f60f4ae6.png" className="absolute top-[-0.1%] left-[-7.46%] h-[109.43%] w-[113.38%] max-w-none" />
      </span>
      <span className={slot} aria-hidden="true"><Icon name="reel" /></span>
      <span className={slot} aria-hidden="true"><Icon name="apps" /></span>
    </div>
  )
}

type ThreadReference = { author: string; text: string; mode: 'reply' | 'quote' | 'forward' }
type ThreadClip = { kind: 'audio'; duration: number } | ({ kind: 'video'; duration: number } & ({ blob: Blob } | { src: string; poster: string }))
type VideoEvent = 'play' | 'pause' | 'time' | 'end'
type VideoController = { play: () => void; pause: () => void; paused: boolean; currentTime: number; duration: number }
type VideoHandler = (event: VideoEvent, controller: VideoController) => void
const colleagueVideo: ThreadClip = { kind: 'video', duration: 11, src: `${assetPathPrefix}/thread-colleague-demo.mp4`, poster: `${assetPathPrefix}/35f149b1a9e19648.png` }

function mockVideoClip(duration: number): ThreadClip {
  return { kind: 'video', duration, src: `${assetPathPrefix}/thread-colleague-demo.mp4`, poster: `${assetPathPrefix}/35f149b1a9e19648.png` }
}
type ThreadMessage = { text: string; time: string; attachment?: File; reference?: ThreadReference; clip?: ThreadClip }
type SentThreadMessage = ThreadMessage & { id: string }
type RecordingSession = { recorder?: MediaRecorder; stream?: MediaStream; started: number; stoppedAt?: number; mock?: boolean }
const threadActions = [
  ['reply', 'Ответить'],
  ['quote', 'Цитировать фрагмент'],
  ['forward', 'Переслать'],
] as const
const threadTime = () => new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit' }).format(new Date())
const mediaTime = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
const voiceWave = [2, 4, 4, 8, 20, 16, 4, 2, 4, 8, 12, 8, 4, 2, 2, 2, 2, 2, 2, 2, 2, 2, 8, 8, 16, 16, 20, 20, 20, 20, 8, 8, 4, 4, 2, 2, 2, 2, 2, 2, 2, 2, 8, 8, 8, 4, 4, 4, 4, 2] as const
const voiceMotion = 360

function ThreadReferenceCard({ value }: { value: ThreadReference }) {
  return <blockquote className="mb-1 min-w-0 rounded-lg border-l-[3px] border-[#dff8e5] bg-panel px-2 py-1.5 font-roboto text-[12px]/4 tracking-[0.4px] text-muted" style={{ fontVariationSettings: '"wdth" 100' }}>
    <p className="truncate font-[family-name:'Roboto:Medium'] font-medium">{value.mode === 'forward' ? 'Переслано от ' : ''}{value.author}</p>
    <p className="truncate">{value.text}</p>
  </blockquote>
}

function ClipPlayer({ clip, preview = false, onVideoEvent }: { clip: ThreadClip; preview?: boolean; onVideoEvent?: VideoHandler }) {
  const video = clip.kind === 'video'
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [hideOverlay, setHideOverlay] = useState(false)
  const demoOffset = useRef(0)
  const handler = useRef(onVideoEvent)
  handler.current = onVideoEvent
  const playState = useRef({ paused: true, currentTime: 0 })
  const controller = useRef<VideoController | null>(null)
  if (video && controller.current === null) {
    controller.current = {
      play: () => { playState.current.paused = false; setPlaying(true); handler.current?.('play', controller.current!) },
      pause: () => { playState.current.paused = true; setPlaying(false); handler.current?.('pause', controller.current!) },
      get paused() { return playState.current.paused },
      get currentTime() { return playState.current.currentTime },
      get duration() { return clip.duration },
    }
  }
  useEffect(() => {
    if (!video || !playing) { setHideOverlay(false); return }
    const timer = window.setTimeout(() => setHideOverlay(true), 2000)
    return () => window.clearTimeout(timer)
  }, [video, playing])
  useEffect(() => {
    if (clip.kind !== 'audio' || !playing) return
    const started = performance.now() - demoOffset.current * 1000
    const timer = window.setInterval(() => {
      const position = (performance.now() - started) / 1000
      if (position >= clip.duration) {
        demoOffset.current = 0
        setElapsed(0)
        setPlaying(false)
      } else {
        demoOffset.current = position
        setElapsed(position)
      }
    }, 50)
    return () => window.clearInterval(timer)
  }, [clip, playing])
  useEffect(() => {
    if (!video || !playing) return
    const started = performance.now() - demoOffset.current * 1000
    const timer = window.setInterval(() => {
      const position = (performance.now() - started) / 1000
      playState.current.currentTime = position
      if (position >= clip.duration) {
        demoOffset.current = 0
        playState.current.paused = true
        playState.current.currentTime = 0
        setPlaying(false)
        handler.current?.('end', controller.current!)
      } else {
        demoOffset.current = position
        handler.current?.('time', controller.current!)
      }
    }, 50)
    return () => window.clearInterval(timer)
  }, [video, playing, clip.duration])
  const toggle = () => {
    if (!video) { setPlaying(current => !current); return }
    const current = controller.current
    if (!current) return
    if (current.paused) current.play()
    else current.pause()
  }
  return <div className={video ? `relative mx-auto aspect-square w-40 max-w-full rounded-full bg-black ${preview ? 'mb-2' : ''}` : `flex min-w-0 items-center gap-1 ${preview ? 'h-10 rounded-full bg-[#0cc44d] px-1 pr-3 text-white' : ''}`}>
    {video ? <>
      <Image file="307b116312d9f249.svg" className="absolute left-1/2 top-1/2 max-w-none -translate-1/2" />
      <Image file="104e1f31cf4289e7.svg" className="absolute right-0 top-0 max-w-none" />
      <Image file="35f149b1a9e19648.png" className="absolute inset-[3px] size-[calc(100%-6px)] rounded-full object-cover" />
    </> : null}
    {!video && !preview && <span className="sr-only">Демозапись без звука</span>}
    <button type="button" aria-label={playing ? 'Поставить на паузу' : video ? 'Воспроизвести видео' : 'Воспроизвести демозапись без звука'} onClick={toggle} className={`grid size-11 shrink-0 place-items-center rounded-full ${video ? 'group absolute inset-0 size-full' : preview ? 'w-9' : 'bg-black/60'}`}>
      {video ? <span className={`relative grid size-10 place-items-center ${playing && hideOverlay ? 'opacity-0 group-focus-visible:opacity-100' : ''}`}>
        <Image file="33a235d16416b5f2.svg" className="absolute" /><span className="relative"><Icon name={playing ? 'videoPause' : 'videoPlay'} /></span>
      </span> : <Icon name={playing ? 'videoPause' : 'audioPlay'} />}
    </button>
    {!video && <div aria-hidden="true" className="flex min-w-0 flex-1 items-center gap-px overflow-hidden">{voiceWave.map((height, i) => <span key={i} className={`flex-1 rounded-full ${i / voiceWave.length < elapsed / clip.duration ? 'bg-current' : preview ? 'bg-[#eeeefb8c]' : 'bg-muted'}`} style={{ height }} />)}</div>}
    {!video && <span className={`whitespace-nowrap ${preview ? "font-[family-name:'Roboto:Medium'] text-[12px]/4 font-medium tracking-[0.4px] tabular-nums" : `${sf} text-xs`}`} style={preview ? { fontVariationSettings: '"wdth" 100' } : undefined}>{mediaTime(playing || elapsed > 0 ? elapsed : clip.duration)}</span>}
  </div>
}

function useThreadRecorder() {
  const [state, setState] = useState<'idle' | 'requesting' | 'recording' | 'locked' | 'preview' | 'discarded'>('idle')
  const [kind, setKind] = useState<ThreadClip['kind']>('audio')
  const [elapsed, setElapsed] = useState(0)
  const [clip, setClip] = useState<ThreadClip>()
  const [stream, setStream] = useState<MediaStream>()
  const [error, setError] = useState('')
  const session = useRef<RecordingSession | null>(null)
  const stop = (discard = false) => {
    const current = session.current
    if (current && kind === 'audio' && !discard) {
      session.current = null
      setClip({ kind: 'audio', duration: Math.min(60, Math.max(1, (performance.now() - current.started) / 1000)) })
      setState('preview')
      return
    }
    if (current && current.mock && !discard) {
      session.current = null
      setClip(mockVideoClip(Math.min(60, Math.max(1, (performance.now() - current.started) / 1000))))
      setState('preview')
      return
    }
    if (current?.recorder && !discard) {
      if (current.stoppedAt === undefined && current.recorder.state !== 'inactive') {
        current.stoppedAt = performance.now()
        current.recorder.stop()
      }
      return
    }
    session.current = null
    if (current?.recorder && current.recorder.state !== 'inactive') current.recorder.stop()
    current?.stream?.getTracks().forEach(track => track.stop())
    setStream(undefined)
    setClip(undefined)
    setState('idle')
  }
  useEffect(() => () => {
    const current = session.current
    session.current = null
    if (current?.recorder && current.recorder.state !== 'inactive') current.recorder.stop()
    current?.stream?.getTracks().forEach(track => track.stop())
  }, [])
  useEffect(() => {
    if (state !== 'recording' && state !== 'locked') return
    const timer = window.setInterval(() => {
      if (!session.current) return
      const seconds = (performance.now() - session.current.started) / 1000
      setElapsed(seconds)
      if (seconds >= 60) stop()
    }, 50)
    return () => window.clearInterval(timer)
  }, [state, kind])
  useEffect(() => {
    if (state !== 'discarded') return
    const timer = window.setTimeout(() => setState('idle'), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 120 : voiceMotion + 70)
    return () => window.clearTimeout(timer)
  }, [state])
  async function start(nextKind: ThreadClip['kind'], mock = false) {
    if (session.current) return
    setError('')
    setKind(nextKind)
    setElapsed(0)
    if (nextKind === 'audio' || mock) {
      session.current = { started: performance.now(), mock: nextKind === 'video' }
      setState('recording')
      return
    }
    setState('requesting')
    const current: RecordingSession = { started: 0 }
    session.current = current
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        stop(true)
        setError('Запись видео недоступна в этом браузере или окне предпросмотра.')
        return
      }
      const input = await navigator.mediaDevices.getUserMedia({ audio: true, video: { facingMode: 'user', width: { ideal: 480 }, height: { ideal: 480 } } })
      if (session.current !== current) { input.getTracks().forEach(track => track.stop()); return }
      current.stream = input
      const recorder = new MediaRecorder(input)
      current.recorder = recorder
      const pieces: Blob[] = []
      recorder.ondataavailable = event => { if (event.data.size) pieces.push(event.data) }
      recorder.onstop = () => {
        input.getTracks().forEach(track => track.stop())
        if (session.current !== current) return
        session.current = null
        setStream(undefined)
        if (!pieces.length) { setError('Запись не получилась. Попробуйте ещё раз.'); setState('idle'); return }
        setClip({ blob: new Blob(pieces, { type: recorder.mimeType || pieces[0].type }), kind: nextKind, duration: ((current.stoppedAt ?? performance.now()) - current.started) / 1000 })
        setState('preview')
      }
      recorder.onerror = () => {
        if (session.current === current) { stop(true); setError('Не удалось завершить запись.') }
      }
      current.started = performance.now()
      recorder.start()
      setStream(input)
      setState('recording')
    } catch {
      if (session.current === current) {
        stop(true)
        setError('Камера или микрофон недоступны. Проверьте разрешения браузера.')
      }
    }
  }
  const discard = () => { const mock = session.current?.mock; stop(true); if (kind === 'audio' || mock) setState('discarded') }
  return { state, kind, elapsed, clip, stream, error, setError, start, stop, discard, lock: () => setState('locked') }
}

const centeredRecorderAsset = 'absolute left-1/2 top-1/2 -translate-1/2 max-w-none'

function ThreadSendIcon() {
  return <span aria-hidden="true" className="relative grid size-10 place-items-center">
    <Image file="801f7004bbc9ccc4.svg" className={centeredRecorderAsset} />
    <span className="relative"><Icon name="send" /></span>
  </span>
}

function VoiceTrashIcon() {
  return <span aria-hidden="true" className="relative grid size-10 place-items-center">
    <Image file="8030138246fa9e26.svg" className={centeredRecorderAsset} />
    <span className="relative"><Icon name="trash" /></span>
  </span>
}

function VoiceDiscardMic() {
  return <span aria-hidden="true" className="relative block size-[52px]">
    <Image file="ac31d8579a492559.svg" className={centeredRecorderAsset} />
    <Image file="801f7004bbc9ccc4.svg" className={centeredRecorderAsset} />
    <span className={centeredRecorderAsset}><Icon name="flyingMic" /></span>
  </span>
}

function ThreadRecorder({ recorder, onSend }: { recorder: ReturnType<typeof useThreadRecorder>; onSend: (clip: ThreadClip) => void }) {
  const { state, kind, elapsed, clip, stream, stop, discard } = recorder
  const mockVideo = kind === 'video' && !stream
  const bigButton = kind === 'audio' || mockVideo
  const camera = useRef<HTMLVideoElement>(null)
  const primary = useRef<HTMLButtonElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const gesture = useRef<{ pointer: number; x: number; y: number; started: number; preview: boolean } | null>(null)
  const swiped = useRef(false)
  const [dragX, setDragX] = useState(0)
  const [flightX, setFlightX] = useState(0)
  const showingDiscardTarget = bigButton && dragX > 16
  useEffect(() => {
    if (camera.current) camera.current.srcObject = stream ?? null
  }, [stream])
  useEffect(() => { primary.current?.focus({ preventScroll: true }) }, [state])
  function discardVoice(distance = 0) {
    setFlightX(distance)
    setDragX(0)
    discard()
  }
  function beginSwipe(event: React.PointerEvent<HTMLElement>, preview = false) {
    if (!event.isPrimary || event.button !== 0) return
    swiped.current = false
    gesture.current = { pointer: event.pointerId, x: event.clientX, y: event.clientY, started: performance.now(), preview }
    if (!preview) event.currentTarget.setPointerCapture(event.pointerId)
  }
  function moveSwipe(event: React.PointerEvent<HTMLElement>) {
    const start = gesture.current
    if (start?.pointer !== event.pointerId) return
    const dx = Math.max(0, start.x - event.clientX)
    if (dx < 8 || dx <= Math.abs(start.y - event.clientY)) { setDragX(0); return }
    if (start.preview && !event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.setPointerCapture(event.pointerId)
    setDragX(Math.min(dx, Math.max(0, (bar.current?.clientWidth ?? 320) - 86)))
  }
  function finishSwipe(event: React.PointerEvent<HTMLElement>) {
    const start = gesture.current
    if (start?.pointer !== event.pointerId) return
    gesture.current = null
    const dx = start.x - event.clientX
    const dy = start.y - event.clientY
    const flick = dx >= 28 && (performance.now() - start.started) < 180
    swiped.current = Math.max(Math.abs(dx), Math.abs(dy)) > 8
    if (bigButton && (dx >= 52 || flick) && dx > Math.abs(dy)) {
      discardVoice(start.preview ? Math.min(dx, 70) : Math.min(dx, Math.max(0, (bar.current?.clientWidth ?? 320) - 86)))
    } else {
      setDragX(0)
      if (!start.preview && state === 'recording' && dy > 28 && dy > Math.abs(dx)) recorder.lock()
    }
  }
  function resetSwipe() {
    gesture.current = null
    swiped.current = false
    setDragX(0)
  }
  const discardClick = () => bigButton ? discardVoice() : discard()
  const circle = centeredRecorderAsset
  return <div className="relative z-50 mx-2 shrink-0" onKeyDown={event => {
    if ((event.key === 'Escape' || (event.key === 'Delete' && bigButton)) && state !== 'discarded') { event.preventDefault(); discardClick() }
  }}>
    {state === 'discarded' ? <div role="status" className="relative flex h-14 items-center rounded-full bg-panel px-2">
      <span className="motion-safe:animate-[voice-trash_360ms_ease-out_both]"><VoiceTrashIcon /></span>
      <span className="sr-only">Демозапись удалена</span>
      <span aria-hidden="true" className="pointer-events-none absolute top-1/2 hidden size-[52px] -translate-1/2 place-items-center motion-safe:grid motion-safe:animate-[voice-throw_360ms_cubic-bezier(0.33,0,0.75,0.7)_both]" style={{ '--voice-travel-start': `${32 + flightX}px` } as CSSProperties}>
        <VoiceDiscardMic />
      </span>
    </div> : state === 'preview' && clip ? <>
      {clip.kind === 'audio' && <p role="status" className="sr-only">Демозапись без звука</p>}
      {clip.kind === 'video' && <ClipPlayer clip={clip} preview />}
      <div ref={bar} className="flex min-h-14 items-center gap-1.5 rounded-full bg-panel px-1.5">
        <button type="button" aria-label="Удалить запись" className="grid size-11 shrink-0 place-items-center rounded-full" onClick={discardClick}><VoiceTrashIcon /></button>
        <div className="min-w-0 flex-1 touch-pan-y" onPointerDown={event => { if (clip.kind === 'audio') beginSwipe(event, true) }} onPointerMove={moveSwipe} onPointerUp={finishSwipe} onPointerCancel={resetSwipe} onClickCapture={event => {
          if (event.detail && swiped.current) { event.stopPropagation(); swiped.current = false }
        }}>{clip.kind === 'audio' ? <ClipPlayer clip={clip} preview /> : <p className="text-sm">Видео · {mediaTime(clip.duration)}</p>}</div>
        <button ref={primary} type="button" aria-label="Отправить запись" className="grid size-11 shrink-0 place-items-center rounded-full" onClick={() => { onSend(clip); stop(true) }}><ThreadSendIcon /></button>
      </div>
    </> : <>
      {kind === 'video' && stream && <video ref={camera} muted autoPlay playsInline aria-label="Предпросмотр камеры" className="mx-auto mb-2 size-40 rounded-full border-2 border-[#0cc44d] object-cover" />}
      {mockVideo && <p role="status" className="sr-only">Имитация видеозаписи. Камера выключена.</p>}
      {kind === 'audio' && <p role="status" className="sr-only">Имитация записи. Микрофон выключен.</p>}
      <div ref={bar} className="relative flex min-h-14 items-center rounded-full bg-panel px-3">
        {state === 'requesting' ? <p role="status" className="min-w-0 flex-1 text-sm">Ожидание разрешения…</p> : <>
          <Icon name={state === 'locked' ? 'lockedDot' : 'recordingDot'} />
          <span className="shrink-0 font-roboto text-[13px]/5 tracking-[0.25px] tabular-nums" style={{ fontVariationSettings: '"wdth" 100' }}>{mediaTime(elapsed)},{String(Math.floor(elapsed % 1 * 100)).padStart(2, '0')}</span>
        </>}
        <button type="button" aria-label="Отменить запись" onClick={discardClick} className={`flex min-h-11 items-center justify-center gap-0.5 rounded-full px-1 font-roboto text-[13px]/5 tracking-[0.25px] ${state === 'requesting' ? '' : 'absolute left-[48%] -translate-x-1/2'} ${state === 'locked' ? 'text-[#0cc44d]' : 'text-muted'} ${dragX > 16 ? 'invisible' : ''}`} style={{ fontVariationSettings: '"wdth" 100' }}>
          {state === 'recording' && <Icon name="cancelSwipe" />}{state === 'recording' ? 'Влево — отмена' : 'Отмена'}
        </button>
        {showingDiscardTarget && <span className="pointer-events-none absolute left-2 z-10"><VoiceTrashIcon /></span>}
        {state !== 'requesting' && <div className="absolute right-0 top-[calc(50%+1px)] grid size-16 -translate-y-1/2 place-items-center">
          {bigButton && <button type="button" aria-label={state === 'recording' ? 'Зафиксировать запись' : 'Завершить зафиксированную запись'} onClick={state === 'recording' ? recorder.lock : () => stop()} className={`absolute bottom-[calc(50%+67px)] z-10 grid min-h-11 min-w-11 place-items-center rounded-full ${state === 'recording' ? 'bg-[#253528] py-2' : ''}`}>
            {state === 'recording' ? <><Icon name="lock" /><Icon name="swipeUp" /></> : <><Image file="4a208ea8619256ec.svg" className={circle} /><span className="relative"><Icon name="stop" /></span></>}
          </button>}
          <button ref={primary} type="button" aria-label="Остановить запись" onClick={event => {
            if (event.detail && swiped.current) { swiped.current = false; return }
            stop()
          }} onPointerDown={event => beginSwipe(event)} onPointerMove={bigButton ? moveSwipe : undefined} onPointerUp={finishSwipe} onPointerCancel={resetSwipe} onLostPointerCapture={() => { if (gesture.current) resetSwipe() }} className={`absolute left-1/2 top-1/2 grid -translate-1/2 touch-none select-none place-items-center rounded-full ${bigButton ? 'size-24' : 'size-14 bg-[#0cc44d]'}`}>
            {bigButton ? <span className={`pointer-events-none absolute left-1/2 top-1/2 ${dragX === 0 ? 'motion-safe:transition-transform motion-safe:duration-150' : ''}`} style={{ transform: `translate(calc(-50% - ${dragX}px), -50%)${showingDiscardTarget ? ' rotate(-20deg)' : ''}` }}>{showingDiscardTarget ? <VoiceDiscardMic /> : <span className={`block ${dragX === 0 ? 'motion-safe:animate-[recording-pulse_1.6s_ease-in-out_infinite]' : ''}`}><Icon name={kind === 'audio' ? 'recordingButton' : 'recordingButtonVideo'} /></span>}</span> : <Icon name="stop" />}
          </button>
        </div>}
      </div>
    </>}
  </div>
}

function ThreadAvatar({ community = false }: { community?: boolean }) {
  const mask = community ? '7d1c34db832e19c5.svg' : 'e608f23c452bbd35.svg'
  return (
    <span className={`relative block shrink-0 mask-no-repeat ${community ? 'size-5' : 'size-8'}`} style={{ maskImage: `url(${assetPathPrefix}/${mask})` }}>
      <Image file={community ? '9de250679d366322.png' : 'a36c721feabe90a9.png'} className="absolute inset-0 size-full object-cover" />
      {community && <span className="pointer-events-none absolute -inset-[1.5px]"><Image file="2e680f59721d001b.svg" /></span>}
    </span>
  )
}

type SelectedMessage = { message: ThreadMessage; messageId?: string; own: boolean; first: boolean; grouped: boolean; anchor: HTMLDivElement; trigger: HTMLButtonElement }

function ThreadBubble({ message, messageId, own = false, first = false, grouped = false, onActions, onVideoEvent, preview = false }: {
  message: ThreadMessage; messageId?: string; own?: boolean; first?: boolean; grouped?: boolean; onActions?: (selection: SelectedMessage) => void; onVideoEvent?: VideoHandler; preview?: boolean
}) {
  const anchor = useRef<HTMLDivElement>(null)
  const voiceActions = useRef<HTMLButtonElement>(null)
  const ownVoice = own && message.clip?.kind === 'audio'
  const ownVideo = own && message.clip?.kind === 'video'
  function open(trigger: HTMLButtonElement) {
    if (anchor.current) onActions?.({ message, messageId, own, first, grouped, anchor: anchor.current, trigger })
  }
  const bubble = (
        <div ref={anchor} onClick={(ownVoice || ownVideo) && !preview ? event => {
          if (voiceActions.current && event.target instanceof Element && !event.target.closest('button, a')) open(voiceActions.current)
        } : undefined} className={ownVideo ? 'ml-auto max-w-full' : `max-w-full rounded-bl-2xl rounded-tl-2xl px-3 pt-3 pb-2 ${own ? 'ml-auto rounded-br-2xl bg-[#232d25]' : preview ? 'bg-[#202022]' : 'bg-[#d6d6e512]'} ${ownVoice || preview ? 'w-full' : ''} ${first ? 'rounded-br-2xl' : ''} ${!own && !first ? `w-full ${grouped ? 'rounded-tr-lg rounded-br-2xl' : 'rounded-tr-2xl rounded-br-lg'}` : ''}`}>
          {message.reference && <ThreadReferenceCard value={message.reference} />}
          {message.text && (preview
            ? <p className="min-h-11 max-w-full content-center text-[16px]/5 tracking-[-0.24px] break-words whitespace-pre-wrap">{message.text}</p>
            : <button type="button" aria-haspopup="dialog" onContextMenu={event => { event.preventDefault(); open(event.currentTarget) }} onClick={event => open(event.currentTarget)} className="block min-h-11 max-w-full text-left text-[16px]/5 tracking-[-0.24px] break-words whitespace-pre-wrap">{message.text}</button>)}
          {message.clip && <ClipPlayer clip={message.clip} onVideoEvent={onVideoEvent} />}
          {message.attachment && <ThreadAttachment file={message.attachment} />}
          <div className={`${ownVideo ? 'mt-1' : ''} flex items-center justify-end gap-2`}>
            {!ownVoice && !ownVideo && !message.text && (preview ? <span className="grid size-11 place-items-center rounded-full"><Icon name="threadMore" /></span> : <button type="button" aria-label="Действия с сообщением" aria-haspopup="dialog" onClick={event => open(event.currentTarget)} className="grid size-11 place-items-center rounded-full"><Icon name="threadMore" /></button>)}
            {(ownVoice || ownVideo) && !message.text && !preview
              ? <button ref={voiceActions} type="button" aria-label={ownVoice ? 'Действия с голосовым сообщением' : 'Действия с видеосообщением'} aria-haspopup="dialog" onClick={event => open(event.currentTarget)} className={`${target} ${sf} text-right text-[12px]/4 text-muted`}>{message.time}</button>
              : <p className={`${sf} text-right text-[12px]/4 text-muted`}>{message.time}</p>}
          </div>
        </div>
  )
  if (preview) return bubble
  return (
    <div className={`flex ${own ? 'justify-end pl-8' : grouped ? 'pr-8 pl-10' : 'gap-2 pr-8'}`}>
      {!own && !grouped && <ThreadAvatar />}
      <div className={`flex min-w-0 flex-col items-start gap-1 ${own || grouped || !first ? 'w-full max-w-64' : ''}`}>
        {!own && !grouped && <p className={`${sf} flex flex-wrap gap-x-1 text-[12px]/4 text-muted`}><span>Марина Волкова</span><span>Админ</span></p>}
        {bubble}
      </div>
    </div>
  )
}

function ThreadAttachment({ file }: { file: File }) {
  const [url, setUrl] = useState('')
  useEffect(() => {
    const localUrl = URL.createObjectURL(file)
    setUrl(localUrl)
    return () => URL.revokeObjectURL(localUrl)
  }, [file])
  return <a href={url || undefined} download={file.name} className="flex min-h-11 items-center text-[14px]/5 break-all underline">Вложение: {file.name}</a>
}

function MessageActions({ selected, topicId, onClose, onReference, onForward, onDelete }: {
  selected: SelectedMessage; topicId: number; onClose: () => void; onReference: (reference: ThreadReference) => void; onForward: (topicId: number, message: ThreadMessage) => void; onDelete: (id: string) => void
}) {
  const { message, messageId, own, first, grouped, anchor, trigger } = selected
  const [view, setView] = useState<'actions' | 'quote' | 'forward'>('actions')
  const [destination, setDestination] = useState(topicId)
  const dialog = useRef<HTMLDialogElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const textSelection = useRef<HTMLTextAreaElement>(null)
  const author = own ? 'Вы' : 'Марина Волкова'
  const text = message.text || message.attachment?.name || (message.clip?.kind === 'video' ? 'Видеосообщение' : 'Голосовое сообщение')
  useLayoutEffect(() => {
    const modal = dialog.current
    if (!modal) return
    modal.showModal()
    return () => {
      modal.close()
      trigger.focus({ preventScroll: true })
    }
  }, [trigger])
  useLayoutEffect(() => {
    const modal = dialog.current
    const menu = panel.current
    const bubble = preview.current
    if (!modal || !menu || !bubble) return
    const position = () => {
      const viewport = modal.getBoundingClientRect()
      const thread = anchor.closest('main')?.getBoundingClientRect() ?? viewport
      const rect = anchor.getBoundingClientRect()
      const margin = 12
      const gap = 16
      const left = Math.max(viewport.left, thread.left) + margin
      const right = Math.min(viewport.right, thread.right) - margin
      const top = viewport.top + margin
      const bottom = viewport.bottom - margin
      const width = Math.min(rect.width, right - left)
      const bubbleLeft = Math.max(left, Math.min(rect.left, right - width))
      const menuWidth = Math.min(view === 'actions' ? 251 : 288, right - left)
      bubble.style.width = `${width}px`
      menu.style.width = `${menuWidth}px`
      menu.style.maxHeight = `${Math.max(0, Math.min(bottom - top - gap - 48, Math.max(192, (bottom - top) * 0.66)))}px`
      const menuHeight = menu.offsetHeight
      const bubbleHeight = Math.min(rect.height, Math.max(0, bottom - top - menuHeight - gap))
      const above = rect.top - top >= menuHeight + gap || rect.top - top >= bottom - rect.bottom
      const minBubbleTop = top + (above ? menuHeight + gap : 0)
      const maxBubbleTop = bottom - bubbleHeight - (above ? 0 : menuHeight + gap)
      const bubbleTop = Math.max(minBubbleTop, Math.min(rect.top, maxBubbleTop))
      const menuLeft = Math.max(left, Math.min(own ? bubbleLeft + width - menuWidth : bubbleLeft + 13, right - menuWidth))
      bubble.style.left = `${bubbleLeft - viewport.left}px`
      bubble.style.top = `${bubbleTop - viewport.top}px`
      bubble.style.height = `${bubbleHeight}px`
      menu.style.left = `${menuLeft - viewport.left}px`
      menu.style.top = `${(above ? bubbleTop - gap - menuHeight : bubbleTop + bubbleHeight + gap) - viewport.top}px`
    }
    position()
    const observer = new ResizeObserver(position)
    observer.observe(modal)
    observer.observe(menu)
    observer.observe(anchor)
    return () => observer.disconnect()
  }, [anchor, own, view])
  useEffect(() => {
    if (view === 'quote') { textSelection.current?.focus(); textSelection.current?.select() }
    if (view === 'forward') dialog.current?.querySelector('select')?.focus()
  }, [view])
  return <dialog ref={dialog} aria-label="Действия с сообщением" onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) onClose() }} className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent text-ink backdrop:bg-black/65 backdrop:backdrop-blur-[2px]">
    <div ref={panel} className={`absolute z-10 grid overflow-y-auto rounded-3xl ${view === 'actions' ? 'gap-1 bg-[#1e2b4414] p-2 backdrop-blur-[4px]' : 'gap-3 bg-panel p-3'}`}>
      {view === 'actions' ? <>
        {threadActions.map(([action, label]) => <button autoFocus={action === 'reply'} key={action} type="button" onClick={() => {
          if (action === 'reply') onReference({ mode: action, author, text })
          else setView(action)
        }} className={`${medium} flex min-h-12 items-center gap-3 rounded-full bg-[#262629] px-4 text-left text-[14px]/5 tracking-[0.04px] hover:bg-[#353538]`}><Icon name={action} />{label}</button>)}
        {own && messageId && <button type="button" onClick={() => onDelete(messageId)} className={`${medium} min-h-12 rounded-full bg-[#262629] px-4 text-left text-[14px]/5 text-[#ff8276] hover:bg-[#353538]`}>Удалить</button>}
      </> : <>
        {view === 'quote' ? <>
          <label htmlFor="quote-fragment" className="text-sm">Выделите фрагмент</label>
          <textarea id="quote-fragment" rows={4} ref={textSelection} readOnly value={text} className="w-full resize-none rounded-xl bg-[#121213] p-2 text-sm" />
          <button type="button" className={`${medium} min-h-11 rounded-full bg-[#333336] text-sm`} onClick={() => {
            const field = textSelection.current
            const selection = field ? text.slice(field.selectionStart, field.selectionEnd).trim() : ''
            onReference({ mode: 'quote', author, text: selection || text })
          }}>Цитировать</button>
        </> : <>
          <label htmlFor="forward-thread" className="text-sm">Куда переслать</label>
          <select id="forward-thread" value={destination} onChange={event => setDestination(Number(event.target.value))} className="min-h-11 w-full rounded-xl bg-[#121213] px-2 text-sm">
            {topics.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
          <button type="button" className={`${medium} min-h-11 rounded-full bg-[#333336] text-sm`} onClick={() => onForward(destination, { ...message, text: '', time: threadTime(), reference: { mode: 'forward', author, text } })}>Переслать</button>
        </>}
        <button type="button" className="min-h-11 rounded-full text-sm text-muted" onClick={onClose}>Отмена</button>
      </>}
    </div>
    <div ref={preview} className="absolute overflow-hidden">
      <div inert><ThreadBubble message={message} own={own} first={first} grouped={grouped} preview /></div>
    </div>
  </dialog>
}

function ThreadPage({ topic, time, settings, messages, deletedSamples, onBack, onToggle, onSend, onForward, onDelete }: {
  topic: typeof topics[number]; time: string; settings: TopicState; messages: SentThreadMessage[]; deletedSamples: string[];
  onBack: () => void; onToggle: (key: keyof TopicState) => void; onSend: (message: ThreadMessage) => void; onForward: (topicId: number, message: ThreadMessage) => void; onDelete: (id: string) => void;
}) {
  const [draft, setDraft] = useState('')
  const [messageKeyboard, setMessageKeyboard] = useState(false)
  const [attachment, setAttachment] = useState<File>()
  const [note, setNote] = useState('')
  const [deletedMessageId, setDeletedMessageId] = useState<string>()
  const [options, setOptions] = useState(false)
  const [attachMenu, setAttachMenu] = useState(false)
  const [stickerMenu, setStickerMenu] = useState(false)
  const [selected, setSelected] = useState<SelectedMessage>()
  const [reference, setReference] = useState<ThreadReference>()
  const [videoToast, setVideoToast] = useState<{ author: string; time: string; remaining: number; playing: boolean }>()
  const activeVideo = useRef<{ id: string; controller: VideoController } | null>(null)
  const [recordMode, setRecordMode] = useState<ThreadClip['kind']>('audio')
  const recordPress = useRef<{ timer: number; pointer?: number; x?: number; y?: number; key?: string } | null>(null)
  const recorder = useThreadRecorder()
  const back = useRef<HTMLButtonElement>(null)
  const more = useRef<HTMLButtonElement>(null)
  const optionGroup = useRef<HTMLDivElement>(null)
  const filePicker = useRef<HTMLInputElement>(null)
  const photoPicker = useRef<HTMLInputElement>(null)
  const messageInput = useRef<HTMLInputElement>(null)
  const messageForm = useRef<HTMLFormElement>(null)
  const messageKeys = useRef<HTMLDivElement>(null)
  const transcript = useRef<HTMLDivElement>(null)
  const micButton = useRef<HTMLButtonElement>(null)
  const wasRecording = useRef(false)
  const copy = threadCopy[topic.id]
  const hasDraft = Boolean(draft.trim() || attachment)
  const openActions = (selection: SelectedMessage) => {
    setOptions(false)
    setSelected(selection)
  }
  const status = recorder.error || note
  const keyboardOpen = messageKeyboard && recorder.state === 'idle'
  const mockVideoRecording = recorder.kind === 'video' && !recorder.stream && (recorder.state === 'recording' || recorder.state === 'locked')

  function cancelRecordPress() {
    if (!recordPress.current) return false
    window.clearTimeout(recordPress.current.timer)
    recordPress.current = null
    return true
  }

  function beginRecordPress(source: { pointer?: number; x?: number; y?: number; key?: string }) {
    if (recordPress.current) return
    recordPress.current = { ...source, timer: window.setTimeout(() => {
      recordPress.current = null
      setAttachMenu(false)
      setStickerMenu(false)
      setMessageKeyboard(false)
      void recorder.start(recordMode, recordMode === 'video')
    }, 400) }
  }

  function switchRecordMode() {
    setRecordMode(mode => mode === 'audio' ? 'video' : 'audio')
  }

  function openMessageKeyboard() {
    if (!hasNativeKeyboard()) setMessageKeyboard(true)
  }

  function keepMessageFocus(event: React.MouseEvent) {
    if (document.activeElement === messageInput.current) event.preventDefault()
  }

  function handleMessageBlur(event: React.FocusEvent) {
    const next = event.relatedTarget
    if (next === messageInput.current || messageKeys.current?.contains(next) || next?.closest('[data-message-focus]')) return
    setMessageKeyboard(false)
  }

  function closeMessageKeyboard() {
    setMessageKeyboard(false)
    messageInput.current?.blur()
    if (messageKeys.current?.contains(document.activeElement)) {
      messageInput.current?.focus({ preventScroll: true })
      setMessageKeyboard(false)
    }
  }

  useEffect(() => { back.current?.focus({ preventScroll: true }) }, [])
  useEffect(() => {
    if (hasDraft || recorder.state !== 'idle') cancelRecordPress()
    window.addEventListener('blur', cancelRecordPress)
    return () => {
      window.removeEventListener('blur', cancelRecordPress)
      cancelRecordPress()
    }
  }, [hasDraft, recorder.state])
  useEffect(() => {
    const scroll = transcript.current
    if (scroll) scroll.scrollTop = scroll.scrollHeight
  }, [messages.length, recorder.state, Boolean(reference), keyboardOpen])
  useEffect(() => {
    if (recorder.state !== 'idle') { wasRecording.current = true; return }
    if (!wasRecording.current) return
    wasRecording.current = false
    ;(micButton.current ?? messageInput.current)?.focus({ preventScroll: true })
  }, [recorder.state])
  useEffect(() => {
    if (options) optionGroup.current?.querySelector('button')?.focus()
  }, [options])
  useEffect(() => {
    if (!note) return
    const timer = window.setTimeout(() => setNote(''), 3500)
    return () => window.clearTimeout(timer)
  }, [note])
  function updateVideo(id: string, author: string, time: string, duration: number, event: VideoEvent, controller: VideoController) {
    if (event === 'play') {
      if (activeVideo.current?.controller !== controller) activeVideo.current?.controller.pause()
      activeVideo.current = { id, controller }
    }
    if (activeVideo.current?.controller !== controller) return
    const length = Number.isFinite(controller.duration) ? controller.duration : duration
    setVideoToast({ author, time, remaining: Math.max(0, Math.ceil(length - (event === 'end' ? 0 : controller.currentTime))), playing: event === 'end' ? false : !controller.paused })
  }

  function closeVideo() {
    const current = activeVideo.current
    activeVideo.current = null
    current?.controller.pause()
    setVideoToast(undefined)
  }
  function pickAttachment(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0]
    if (selected) { setAttachment(selected); setNote(''); messageInput.current?.focus() }
    event.target.value = ''
  }
  useEffect(() => {
    if (!deletedMessageId) return
    const timer = window.setTimeout(() => setDeletedMessageId(undefined), 2000)
    return () => window.clearTimeout(timer)
  }, [deletedMessageId])

  return (
    <main aria-labelledby="thread-title" className={`relative col-start-1 row-start-1 flex min-h-0 min-w-0 flex-col overflow-x-clip bg-[#121213] ${keyboardOpen ? '' : 'pb-[104px]'}`}>
      {options && <div aria-hidden="true" className="absolute inset-0 z-20" onPointerDown={() => { setOptions(false); more.current?.focus() }} />}
      <header className="relative z-30 shrink-0 bg-[#121213]/80 backdrop-blur-xl" onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOptions(false)
      }} onKeyDown={event => {
        if (event.key === 'Escape' && options) {
          setOptions(false)
          more.current?.focus()
        }
      }}>
        <div className="flex items-center gap-3 px-3 pt-[52px] pb-3 [@media(max-height:600px)]:pt-3">
          <button ref={back} onClick={onBack} aria-label="Назад из ветки" className="grid size-12 shrink-0 place-items-center rounded-full bg-[#e1e1f817] hover:bg-white/15"><Icon name="back" /></button>
          <h1 id="thread-title" className={`${medium} flex-1 text-[26px]/8 tracking-[-0.38px]`}>Ветка</h1>
          <button ref={more} type="button" aria-label="Настройки ветки" aria-expanded={options} aria-controls={options ? 'thread-options' : undefined} onClick={() => setOptions(!options)} className={`grid size-12 shrink-0 place-items-center rounded-full ${options ? 'bg-[#f2f3f5]' : 'bg-[#e1e1f817] hover:bg-white/15'}`}><Icon name={options ? 'threadMoreActive' : 'threadMore'} /></button>
        </div>
        <div className="flex flex-col gap-0.5 px-3 pb-1">
          <div className="flex h-6 items-center gap-2 text-[14px]/[18px] tracking-[-0.08px] text-muted">
            <span>{time}</span>
            <NotificationMark enabled={settings.notifications} />
            {settings.pinned && <span role="img" aria-label="Закреплено"><Icon name="pinMark" /></span>}
          </div>
          <p className="flex items-center gap-2 text-[13px]/4"><ThreadAvatar community />Плаванье | Альфа-Спорт</p>
          <p className="text-[14px]/[18px] tracking-[-0.08px]">{topic.title}</p>
        </div>
        {options && <div id="thread-options" ref={optionGroup} role="group" aria-label="Настройки ветки" className="absolute top-[110px] right-2 grid w-[251px] max-w-[calc(100%-16px)] gap-1 rounded-3xl bg-[#1e2b4414] p-2 backdrop-blur [@media(max-height:600px)]:top-[70px]">
          <SwitchRow icon="pin" label="Закреп" checked={settings.pinned} onToggle={() => onToggle('pinned')} />
          <SwitchRow icon="bell" label="Уведомления" checked={settings.notifications} onToggle={() => onToggle('notifications')} />
        </div>}
        {videoToast && <div role="group" aria-label="Управление видеосообщением" className="absolute inset-x-3 top-full mt-1.5 flex h-9 items-center gap-1.5 rounded-full bg-[#262629] pl-1.5">
          <button type="button" aria-label={videoToast.playing ? 'Поставить видео на паузу' : 'Продолжить видео'} onClick={() => {
            const controller = activeVideo.current?.controller
            if (!controller) return
            if (controller.paused) controller.play()
            else controller.pause()
          }} className={`${target} flex shrink-0 items-center gap-1 rounded-full border border-[#36363a] py-0.5 pr-2 pl-1`}>
            <Icon name={videoToast.playing ? 'videoToast' : 'videoToastPlay'} /><span className="text-xs tabular-nums">{mediaTime(videoToast.remaining)}</span>
          </button>
          <p className={`${sf} flex min-w-0 flex-1 items-center gap-1.5 text-xs`}><span className="shrink-0">{videoToast.author}</span><span className="truncate text-muted">в {videoToast.time}</span></p>
          <button type="button" aria-label="Закрыть плеер" onClick={closeVideo} className={`${target} grid size-8 shrink-0 place-items-center rounded-full`}><Icon name="close" /></button>
        </div>}
      </header>

      <div ref={transcript} tabIndex={0} role="log" aria-label={`Сообщения: ${topic.title}`} className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4 pt-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:-outline-offset-2">
        <div className="mt-auto flex flex-col gap-4">
          <p className="text-center text-[14px]/5 tracking-[-0.08px] text-muted">21 ноября</p>
          <ThreadBubble first message={{ text: copy[0], time: '18:42' }} onActions={openActions} />
          {!deletedSamples.includes('sample-reply') && <ThreadBubble own messageId="sample-reply" message={{ text: copy[1], time: '18:44' }} onActions={openActions} />}
          <div className="grid gap-1">
            <ThreadBubble message={{ text: copy[2], time: '18:45' }} onActions={openActions} />
            <ThreadBubble grouped message={{ text: copy[3], time: '18:46' }} onActions={openActions} />
          </div>
          {threadHistory[topic.id].map((text, index) => {
            const id = `sample-history-${index}`
            return !deletedSamples.includes(id) && <ThreadBubble key={id} own={index % 2 === 0} messageId={id} message={{ text, time: `18:${48 + index * 2}` }} onActions={openActions} />
          })}
          {topic.id === 0 && <div className="flex items-start gap-2">
            <ThreadAvatar />
            <div className="flex min-w-0 flex-col items-start gap-1">
              <p className={`${sf} flex flex-wrap gap-x-1 text-xs text-muted`}><span>Марина Волкова</span><span>Админ</span></p>
              <ClipPlayer clip={colleagueVideo} onVideoEvent={(event, controller) => updateVideo('colleague', 'Марина Волкова', '18:42', colleagueVideo.duration, event, controller)} />
            </div>
          </div>}
          {messages.map(message => <ThreadBubble key={message.id} own messageId={message.id} message={message} onActions={openActions} onVideoEvent={(event, controller) => updateVideo(message.id, message.reference?.mode === 'forward' ? message.reference.author : 'Вы', message.time, message.clip?.duration ?? 0, event, controller)} />)}
        </div>
      </div>
      <div role="status" className="pointer-events-none relative z-30 shrink-0">
        {deletedMessageId && <div className="absolute bottom-2 left-1/2 flex min-h-10 w-max max-w-[calc(100%-16px)] -translate-x-1/2 items-center gap-1.5 rounded-[32px] bg-[#ffffffe0] py-2 pr-4 pl-2 font-alfa text-[14px]/5 text-[#030306e0] backdrop-blur-[4px]">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#0cc44d]"><Image file="b229e89eb6388c80.svg" /></span>
          <span>Сообщение удалено</span>
        </div>}
      </div>
      {mockVideoRecording && <>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-40 bg-[#121213]/40 backdrop-blur-xl" />
        <div role="img" aria-label="Предпросмотр записи" className="pointer-events-none absolute left-1/2 top-1/2 z-50 size-64 -translate-x-1/2 -translate-y-1/2">
          <Image file="35f149b1a9e19648.png" className="block size-full rounded-full border-2 border-[#0cc44d] object-cover" />
        </div>
      </>}
      {recorder.state !== 'idle' ? <ThreadRecorder recorder={recorder} onSend={clip => {
        onSend({ text: draft.trim(), attachment, clip, reference, time: threadTime() })
        setReference(undefined); setDraft(''); setAttachment(undefined)
      }} /> : <form ref={messageForm} className="relative mx-2 shrink-0" onKeyDown={event => {
        if (event.key === 'Escape' && !event.nativeEvent.isComposing) { setAttachMenu(false); setStickerMenu(false); if (keyboardOpen) closeMessageKeyboard() }
      }} onSubmit={event => {
        event.preventDefault()
        if (!hasDraft) return
        onSend({ text: draft.trim(), attachment, reference, time: threadTime() })
        setDraft('')
        setAttachment(undefined)
        setNote('')
        setReference(undefined)
        setAttachMenu(false)
        setStickerMenu(false)
        messageInput.current?.focus({ preventScroll: true })
      }}>
        {reference && <div className="mb-1 flex items-center gap-2 rounded-2xl bg-panel px-3"><div className="min-w-0 flex-1 pt-1"><ThreadReferenceCard value={reference} /></div><button type="button" aria-label="Убрать цитату" onClick={() => { setReference(undefined); messageInput.current?.focus() }} className="grid size-11 shrink-0 place-items-center rounded-full"><Icon name="close" /></button></div>}
        {(attachment || status) && <div className="mb-1 flex items-center gap-2 rounded-xl bg-panel px-3 text-[14px]/5 text-muted">
          <span role="status" className="min-w-0 flex-1 py-2 break-words">{status || `Вложение: ${attachment?.name}`}</span>
          <button type="button" aria-label={status ? 'Скрыть подсказку' : 'Удалить вложение'} onClick={() => { if (status) { setNote(''); recorder.setError('') } else setAttachment(undefined); messageInput.current?.focus() }} className="grid size-11 shrink-0 place-items-center rounded-full"><Icon name="close" /></button>
        </div>}
        <div className="flex items-center gap-2 rounded-full bg-panel p-1.5">
          <input ref={filePicker} type="file" accept="image/*,video/*" hidden onChange={pickAttachment} />
          <input ref={photoPicker} type="file" accept="image/*" capture="environment" hidden onChange={pickAttachment} />
          <button type="button" aria-label="Вложения" aria-expanded={attachMenu} onClick={() => { setAttachMenu(!attachMenu); setStickerMenu(false) }} className="relative grid size-11 shrink-0 place-items-center rounded-full">
            <span className="absolute"><Icon name="composerCircle" /></span><span className="relative"><Icon name="paperclip" /></span>
          </button>
          <div data-text-entry className="flex h-10 min-w-0 flex-1 items-center rounded-full bg-[#121213] pl-4 pr-1">
            <input ref={messageInput} aria-label="Сообщение" placeholder="Сообщение" value={draft} onChange={event => setDraft(event.target.value)} onFocus={openMessageKeyboard} onClick={openMessageKeyboard} onBlur={handleMessageBlur} enterKeyHint="send" className="h-full w-full min-w-0 font-roboto text-[16px]/5 tracking-[0.15px] placeholder:text-muted focus-visible:outline-none" style={{ fontVariationSettings: '"wdth" 100' }} />
            <button type="button" data-message-focus aria-label="Стикеры" aria-expanded={stickerMenu} onMouseDown={keepMessageFocus} onBlur={handleMessageBlur} onClick={() => { setStickerMenu(!stickerMenu); setAttachMenu(false) }} className="grid size-11 shrink-0 place-items-center rounded-full"><Icon name="sticker" /></button>
          </div>
          {hasDraft ? <button type="submit" data-message-focus aria-label="Отправить сообщение" onMouseDown={keepMessageFocus} onBlur={handleMessageBlur} className="grid size-11 shrink-0 place-items-center rounded-full"><ThreadSendIcon /></button>
            : <button ref={micButton} type="button" aria-label={recordMode === 'audio' ? 'Голосовое сообщение: удерживайте для записи, нажмите для смены режима' : 'Видеосообщение: удерживайте для записи, нажмите для смены режима'} title="Нажмите для смены режима, удерживайте для записи" onClick={event => {
              if (event.detail === 0) switchRecordMode()
            }} onPointerDown={event => {
              if (!event.isPrimary || event.button !== 0 || recordPress.current) return
              event.currentTarget.setPointerCapture(event.pointerId)
              beginRecordPress({ pointer: event.pointerId, x: event.clientX, y: event.clientY })
            }} onPointerMove={event => {
              const press = recordPress.current
              if (press?.pointer === event.pointerId && Math.hypot(event.clientX - (press.x ?? 0), event.clientY - (press.y ?? 0)) > 12) cancelRecordPress()
            }} onPointerUp={event => {
              if (recordPress.current?.pointer === event.pointerId && cancelRecordPress()) switchRecordMode()
            }} onPointerCancel={cancelRecordPress} onLostPointerCapture={cancelRecordPress} onBlur={cancelRecordPress} onContextMenu={event => event.preventDefault()} onKeyDown={event => {
              if (event.key !== ' ' && event.key !== 'Enter') return
              event.preventDefault()
              if (!event.repeat) beginRecordPress({ key: event.key })
            }} onKeyUp={event => {
              if (event.key !== ' ' && event.key !== 'Enter') return
              event.preventDefault()
              if (recordPress.current?.key === event.key && cancelRecordPress()) switchRecordMode()
            }} className="relative grid size-11 shrink-0 touch-none select-none place-items-center rounded-full">
              <span className="absolute"><Icon name="composerCircle" /></span><span className="relative"><Icon name={recordMode === 'audio' ? 'mic' : 'camera'} /></span>
            </button>}
        </div>
        {attachMenu && <div role="group" aria-label="Вложения" className="absolute bottom-full left-0 z-20 mb-2 grid gap-1 rounded-3xl bg-[#1e2b4414] p-2 backdrop-blur-[4px]">
          <button type="button" className="flex min-h-11 items-center gap-2 rounded-full bg-[#262629] px-3 text-sm" onClick={() => { setAttachMenu(false); photoPicker.current?.click() }}><Icon name="camera" />Сделать фото</button>
          <button type="button" className="flex min-h-11 items-center gap-2 rounded-full bg-[#262629] px-3 text-sm" onClick={() => { setAttachMenu(false); void recorder.start('video') }}><Icon name="camera" />Записать видео</button>
          <button type="button" className="flex min-h-11 items-center gap-2 rounded-full bg-[#262629] px-3 text-sm" onClick={() => { setAttachMenu(false); filePicker.current?.click() }}><Icon name="apps" className="size-5" />Выбрать из галереи</button>
        </div>}
        {stickerMenu && <div role="group" data-message-focus aria-label="Стикеры" onMouseDown={keepMessageFocus} onBlur={handleMessageBlur} className="absolute right-2 bottom-full z-20 mb-2 flex max-w-full flex-wrap rounded-3xl bg-panel p-1">
          {['👍', '❤️', '👏', '😊', '🌊'].map(sticker => <button type="button" key={sticker} className="size-11 rounded-full text-xl hover:bg-white/10" onClick={() => { setDraft(current => `${current} ${sticker}`.trimStart()); setStickerMenu(false); messageInput.current?.focus() }}>{sticker}</button>)}
        </div>}
      </form>}
      {keyboardOpen && <ScreenKeyboard keyboardRef={messageKeys} className="relative z-40 mt-2 max-h-[46dvh] shrink-0 overflow-y-auto" onKey={key => typeScreenKey(messageInput.current, draft, key, setDraft)} onClose={closeMessageKeyboard} onExit={() => setMessageKeyboard(false)} inputRef={messageInput} actionLabel="Отправить" actionDisabled={!hasDraft} onAction={() => messageForm.current?.requestSubmit()} />}
      {selected && <MessageActions selected={selected} topicId={topic.id} onClose={() => setSelected(undefined)} onDelete={id => {
        setSelected(undefined)
        if (activeVideo.current?.id === id) closeVideo()
        onDelete(id)
        setDeletedMessageId(id)
        requestAnimationFrame(() => transcript.current?.focus({ preventScroll: true }))
      }} onReference={value => {
        setSelected(undefined); setReference(value)
        requestAnimationFrame(() => messageInput.current?.focus())
      }} onForward={(destination, message) => {
        onForward(destination, message); setSelected(undefined); setNote(destination === topic.id ? 'Переслано в эту ветку' : 'Переслано в выбранную ветку')
      }} />}
    </main>
  )
}

const keyboardRows = ['йцукенгшщзх', 'фывапролджэ', 'ячсмитьбю']

function hasNativeKeyboard() {
  return navigator.maxTouchPoints > 0 && /Android|iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)
}

function typeScreenKey(input: HTMLInputElement | null, value: string, key: string, update: (text: string) => void) {
  if (!input) return
  const start = input.selectionStart ?? value.length
  const end = input.selectionEnd ?? start
  const from = key === '⌫' && start === end ? Math.max(0, start - 1) : start
  const insert = key === '⌫' ? '' : key
  update(value.slice(0, from) + insert + value.slice(end))
  const cursor = from + insert.length
  requestAnimationFrame(() => input.setSelectionRange(cursor, cursor))
}

function ScreenKeyboard({ keyboardRef, inputRef, className, onKey, onClose, onExit, actionLabel, actionDisabled, onAction }: {
  keyboardRef: React.RefObject<HTMLDivElement | null>; inputRef: React.RefObject<HTMLInputElement | null>; className: string;
  onKey: (key: string) => void; onClose: () => void; onExit: () => void; actionLabel: string; actionDisabled?: boolean; onAction: () => void
}) {
  return <div ref={keyboardRef} role="group" aria-label="Экранная клавиатура" onMouseDown={event => event.preventDefault()} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== inputRef.current) onExit()
  }} onKeyDown={event => {
    if (event.key === 'Escape') onClose()
  }} className={`flex w-full flex-col gap-1.5 border-t border-white/10 bg-[#242426] px-1.5 pt-2 pb-[max(12px,env(safe-area-inset-bottom))] ${className}`}>
    {keyboardRows.map((row, index) => (
      <div key={row} className="flex gap-1">
        {[...row, ...(index === 2 ? ['⌫'] : [])].map(key => (
          <button type="button" key={key} aria-label={key === '⌫' ? 'Удалить символ' : key} onClick={() => onKey(key)} className="min-h-11 min-w-0 flex-1 rounded-md bg-[#404044] text-[16px] active:bg-[#626269]">{key}</button>
        ))}
      </div>
    ))}
    <div className="flex gap-1">
      {actionLabel === 'Отправить' && <button type="button" aria-label="Скрыть клавиатуру" onClick={onClose} className="min-h-11 px-2 rounded-md bg-[#404044] text-[14px]">Скрыть</button>}
      <button type="button" onClick={() => onKey(' ')} className="min-h-11 flex-1 rounded-md bg-[#404044] text-[14px]">Пробел</button>
      <button type="button" disabled={actionDisabled} onClick={onAction} className="min-h-11 min-w-24 rounded-md bg-[#275da6] px-3 text-[14px] disabled:bg-[#404044]">{actionLabel}</button>
    </div>
  </div>
}

export default function App() {
  const [settings, setSettings] = useState<Record<number, TopicState>>({})
  const [menu, setMenu] = useState<number | null>(null)
  const [surface, setSurface] = useState<Surface | null>(null)
  const [showTopics, setShowTopics] = useState(false)
  const [threadId, setThreadId] = useState<number | null>(null)
  const [threadMessages, setThreadMessages] = useState<Record<number, SentThreadMessage[]>>({})
  const [deletedSamples, setDeletedSamples] = useState<Record<number, string[]>>({})
  const nextMessageId = useRef(0)
  const [filter, setFilter] = useState<Filter>('Все')
  const [query, setQuery] = useState('')
  const [searchKeyboard, setSearchKeyboard] = useState(false)
  const [readTopics, setReadTopics] = useState<Record<number, boolean>>({})
  const [now, setNow] = useState(Date.now)
  const sampleTime = useRef(now)
  const feedRef = useRef<HTMLElement>(null)
  const backRef = useRef<HTMLButtonElement>(null)
  const threadTrigger = useRef<HTMLElement | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const keyboardRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000)
    return () => window.clearInterval(timer)
  }, [])
  useEffect(() => {
    if (menu === null) return
    menuRef.current?.querySelector('button')?.focus()
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target) && !menuButton.current?.contains(event.target)) setMenu(null)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMenu(null)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [menu])

  function addThreadMessage(topicId: number, message: ThreadMessage) {
    const stored = { ...message, id: `sent-${nextMessageId.current++}` }
    setThreadMessages(current => ({ ...current, [topicId]: [...(current[topicId] ?? []), stored] }))
  }

  function deleteThreadMessage(topicId: number, id: string) {
    if (id.startsWith('sample-')) {
      setDeletedSamples(current => ({ ...current, [topicId]: [...new Set([...(current[topicId] ?? []), id])] }))
    } else {
      setThreadMessages(current => ({ ...current, [topicId]: (current[topicId] ?? []).filter(message => message.id !== id) }))
    }
  }

  function toggle(id: number, key: keyof TopicState) {
    setSettings(current => {
      const state = current[id] ?? initialTopic
      return { ...current, [id]: { ...state, [key]: !state[key] } }
    })
  }

  const dateFormat = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' })
  const yesterday = new Date(sampleTime.current)
  yesterday.setDate(yesterday.getDate() - 1)
  const previousDay = new Date(now)
  previousDay.setDate(previousDay.getDate() - 1)
  const times = [
    `${3 + Math.max(0, Math.floor((now - sampleTime.current) / 3_600_000))} ч.`,
    yesterday.toDateString() === previousDay.toDateString() ? 'вчера' : dateFormat.format(yesterday),
    '16.01.2007',
  ]
  const dialogTitle = surface?.kind === 'events' ? 'Ближайшие события'
    : surface?.kind === 'event' ? events[surface.index][1]
    : surface?.kind === 'news' ? news[surface.index][1] : ''

  function openTopics() {
    setMenu(null)
    setQuery('')
    setFilter('Все')
    setShowTopics(true)
  }

  function closeTopics() {
    setMenu(null)
    setSearchKeyboard(false)
    setShowTopics(false)
    requestAnimationFrame(() => feedRef.current?.querySelector<HTMLButtonElement>('[aria-label="Обсуждения: все"]')?.focus({ preventScroll: true }))
  }

  function closeThread() {
    setThreadId(null)
    requestAnimationFrame(() => {
      if (threadTrigger.current?.isConnected) threadTrigger.current.focus({ preventScroll: true })
      else (showTopics ? backRef.current : feedRef.current)?.focus({ preventScroll: true })
    })
  }

  function openSearchKeyboard() {
    if (!hasNativeKeyboard()) setSearchKeyboard(true)
  }

  function closeSearchKeyboard() {
    setSearchKeyboard(false)
    searchRef.current?.blur()
  }

  useEffect(() => {
    if (showTopics) backRef.current?.focus({ preventScroll: true })
  }, [showTopics])

  const visibleTopics = allTopics.filter(topic =>
    topic.title.toLocaleLowerCase('ru').includes(query.trim().toLocaleLowerCase('ru')) &&
    (filter !== 'Непрочитанные' || (topic.unread > 0 && !readTopics[topic.id])) &&
    (filter !== 'Активные' || topic.date !== 2),
  )

  function renderTopics(items: typeof topics, full = false) {
    return items.map(({ id, title, likes, replies, unread, date }, index) => {
              const state = settings[id] ?? initialTopic
              const opened = showTopics === full && menu === id
              const shownLikes = likes + Number(state.liked)
              const shownUnread = readTopics[id] ? 0 : unread
              function openTopic(event: React.MouseEvent<HTMLButtonElement>) {
                threadTrigger.current = event.currentTarget
                setMenu(null)
                closeSearchKeyboard()
                setReadTopics(current => ({ ...current, [id]: true }))
                setThreadId(id)
              }
              return (
                <article key={id} className={`relative text-[14px]/[18px] tracking-[-0.08px] ${full ? 'pt-4' : ''} ${index < items.length - 1 ? 'border-b border-[#e1e1f817] pb-4' : ''}`}>
                  <div className="flex h-6 items-center gap-2 text-muted">
                    <span>{times[date]}</span>
                    <NotificationMark enabled={state.notifications} />
                    {state.pinned && <span aria-label="Закреплено" role="img"><Icon name="pinMark" /></span>}
                  </div>
                  <button ref={opened ? menuButton : null} aria-label={`Настройки обсуждения: ${title}`} aria-expanded={opened} aria-controls={opened ? 'discussion-options' : undefined} onClick={() => setMenu(opened ? null : id)} className={`absolute -right-3.5 grid size-11 place-items-center rounded-full ${full ? 'top-1.5' : '-top-2.5'}`}>
                    <Icon name={opened ? 'moreActive' : 'more'} />
                  </button>
                  <button onClick={openTopic} className="block w-full py-0.5 text-left">{title}</button>
                  <div className="mt-1.5 flex h-5 items-center gap-2 text-[13px]/4 tracking-normal text-muted">
                    <button aria-label="Нравится" aria-pressed={state.liked} onClick={() => toggle(id, 'liked')} className="relative flex h-5 min-w-[16px] items-center gap-1 after:absolute after:inset-y-[-12px] after:inset-x-[-4px] after:content-[''] aria-pressed:text-[#ff6e60]">
                      <span className={state.liked ? 'brightness-125' : ''}><Icon name="heart" /></span>{shownLikes || null}
                    </button>
                    <button aria-label={`Открыть обсуждение: ${title}`} onClick={openTopic} className="relative flex h-5 items-center gap-1 after:absolute after:inset-y-[-12px] after:inset-x-[-4px] after:content-['']"><Icon name="comment" />{Math.max(replies, threadCopy[id].length + threadHistory[id].length - 1) + Number(id === 0) + (threadMessages[id]?.length ?? 0) - (deletedSamples[id]?.length ?? 0)}</button>
                    {shownUnread > 0 && <span className={`${medium} rounded-full bg-[#253528] px-2 py-0.5 text-[12px]/4 tracking-[0.19px] text-[#0cc44d]`}>+{shownUnread}</span>}
                  </div>
                  {opened && (
                    <div ref={menuRef} id="discussion-options" role="group" aria-label="Настройки обсуждения" onBlur={event => {
                      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== menuButton.current) setMenu(null)
                    }} className={`absolute right-0 z-20 flex w-[251px] max-w-full flex-col gap-1 rounded-3xl bg-[#1e2b4414] p-2 shadow-[inset_0_5px_6px_-6px_#ffffff50] backdrop-blur-[4px] ${full ? 'top-10' : 'top-6'}`}>
                      <SwitchRow icon="pin" label="Закреп" checked={state.pinned} onToggle={() => toggle(id, 'pinned')} />
                      <SwitchRow icon="bell" label="Уведомления" checked={state.notifications} onToggle={() => toggle(id, 'notifications')} />
                    </div>
                  )}
                </article>
              )
    })
  }

  const viewport = 'col-start-1 row-start-1 flex min-w-0 flex-col overflow-x-hidden overscroll-contain bg-[#121213] pb-28 [scroll-padding-block:16px_112px] [scrollbar-width:none] focus-visible:-outline-offset-2 [&>section]:shrink-0'
  const hideFeed = showTopics || threadId !== null

  return (
    <div lang="ru" data-input-navigation="keyboard" onPointerDownCapture={event => {
      event.currentTarget.dataset.inputNavigation = 'pointer'
    }} onKeyDownCapture={event => {
      if (event.key === 'Tab') event.currentTarget.dataset.inputNavigation = 'keyboard'
    }} className="grid min-h-dvh w-full grid-cols-[minmax(0,360px)] grid-rows-[min(100dvh,839px)] place-content-center bg-[#0d0d0e]">
      <main ref={feedRef} tabIndex={0} aria-label="Страница сообщества" inert={hideFeed} className={`${viewport} overflow-y-hidden gap-2 ${hideFeed ? 'invisible' : ''}`}>
        <h1 className="sr-only">Страница сообщества</h1>
        <section aria-label="Последние новости" className="overflow-hidden rounded-b-3xl bg-panel">
          <div tabIndex={0} aria-label="Лента новостей" className="flex snap-x gap-2 overflow-x-auto px-4 pb-6 [scroll-padding-inline:16px] [scrollbar-width:none]">
            {news.map((item, index) => <NewsCard key={item[0]} item={item} onOpen={() => setSurface({ kind: 'news', index })} />)}
          </div>
        </section>

        <section className="rounded-3xl bg-panel px-4 pt-6 pb-4">
          <SectionTitle title="Обсуждения" onAll={openTopics} />
          <div className="flex flex-col gap-4">
            {renderTopics(topics.slice(0, 3))}
          </div>
        </section>

        <section className="rounded-3xl bg-panel px-4 py-6">
          <SectionTitle title="Ближайшие события" onAll={() => setSurface({ kind: 'events' })} />
          <EventList onOpen={index => setSurface({ kind: 'event', index })} />
        </section>
      </main>
      {showTopics && (
        <main aria-labelledby="topics-title" tabIndex={0} inert={threadId !== null} className={`${viewport} overflow-y-auto [scroll-padding-block-start:132px] ${searchKeyboard ? 'pb-60 [scroll-padding-block-end:240px]' : ''} ${threadId !== null ? 'invisible' : ''}`}>
          <header className="sticky top-0 z-30 shrink-0 bg-[#121213]/80 backdrop-blur-xl">
            <div className="flex items-center gap-3 px-3 pt-[52px] pb-6">
              <button ref={backRef} onClick={closeTopics} aria-label="Назад к сообществу" className="grid size-12 shrink-0 place-items-center rounded-full bg-[#e1e1f817] hover:bg-white/15"><Icon name="back" /></button>
              <h1 id="topics-title" className={`${medium} min-w-0 truncate pr-3 text-[26px]/8 tracking-[-0.38px]`}>Обсуждения</h1>
            </div>
          </header>
          <div className="shrink-0 px-4 pb-1">
            <label data-text-entry className="flex h-10 items-center gap-2 rounded-full bg-[#e1e1f817] px-3">
              <Icon name="magnifier" />
              <input ref={searchRef} type="text" role="searchbox" inputMode="search" enterKeyHint="search" autoComplete="off" value={query} onFocus={openSearchKeyboard} onClick={openSearchKeyboard} onBlur={event => {
                if (!keyboardRef.current?.contains(event.relatedTarget)) setSearchKeyboard(false)
              }} onKeyDown={event => {
                if ((event.key === 'Enter' || event.key === 'Escape') && !event.nativeEvent.isComposing) {
                  event.preventDefault()
                  closeSearchKeyboard()
                }
              }} onChange={event => { setMenu(null); setQuery(event.target.value) }} aria-label="Поиск обсуждений" placeholder="Поиск" className={`${sf} h-full min-w-0 flex-1 text-[14px]/[18px] placeholder:text-muted focus-visible:outline-none`} />
            </label>
            <div role="group" aria-label="Фильтры обсуждений" className="mt-3 flex flex-wrap gap-x-2 gap-y-3">
              {filters.map(label => (
                <button key={label} aria-pressed={label === filter} onClick={() => { setMenu(null); setFilter(label) }} className={`${target} min-h-8 min-w-[52px] rounded-full px-3 text-[14px]/5 tracking-[-0.08px] ${label === filter ? 'bg-[#f2f3f5] text-[#212124]' : 'bg-[#d6d6e512] text-ink'}`}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <section aria-label="Список обсуждений" className="px-4">
            {visibleTopics.length ? renderTopics(visibleTopics, true) : <p role="status" className="py-6 text-[14px]/5 text-muted">{query.trim() ? 'Обсуждения не найдены' : 'Нет обсуждений в этой категории'}</p>}
          </section>
        </main>
      )}
      {threadId !== null && <ThreadPage key={threadId} topic={topics[threadId]} time={times[topics[threadId].date]} settings={settings[threadId] ?? initialTopic} messages={threadMessages[threadId] ?? []} deletedSamples={deletedSamples[threadId] ?? []} onBack={closeThread} onToggle={key => toggle(threadId, key)} onSend={message => addThreadMessage(threadId, message)} onForward={addThreadMessage} onDelete={id => deleteThreadMessage(threadId, id)} />}
      {showTopics && threadId === null && searchKeyboard ? (
        <ScreenKeyboard keyboardRef={keyboardRef} inputRef={searchRef} className="col-start-1 row-start-1 z-40 self-end" onKey={key => typeScreenKey(searchRef.current, query, key, setQuery)} onClose={closeSearchKeyboard} onExit={() => setSearchKeyboard(false)} actionLabel="Найти" onAction={closeSearchKeyboard} />
      ) : <Toolbar onHome={() => threadId !== null ? closeThread() : showTopics ? closeTopics() : feedRef.current?.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })} />}
      {surface && <DetailDialog title={dialogTitle} onClose={() => setSurface(null)}>
        {surface.kind === 'events' && <EventList onOpen={index => setSurface({ kind: 'event', index })} />}
        {surface.kind === 'news' && <><Image key={surface.index} file={news[surface.index][0]} className="aspect-video w-full rounded-2xl object-cover" /><p className="mt-4 text-[14px]/5 text-muted">25 ноября • Маркетинг</p></>}
        {surface.kind === 'event' && <><Image key={surface.index} file={events[surface.index][0]} className="aspect-video w-full rounded-2xl object-cover" /><p className="mt-4 text-[14px]/5 text-muted">{events[surface.index][2]}</p></>}
      </DetailDialog>}
    </div>
  )
}
