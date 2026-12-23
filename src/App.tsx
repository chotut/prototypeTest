import { useEffect, useRef, useState, type ReactNode } from 'react'

const assetPathPrefix = '/assets'
const icons = {
  back: 'dd73059ac96dc743.svg',
  threadMore: 'f8c36cfcf94a4049.svg',
  composerCircle: '0550f816ad5c1166.svg',
  paperclip: '21b09b2df4a4eca8.svg',
  sticker: 'a9e809c8c4a15f52.svg',
  mic: '715a0036c13ddde2.svg',
  magnifier: 'd0f55b609eedd2f2.svg',
  next: 'bc9b82a212c67443.svg',
  open: 'da9bbb198226d000.svg',
  heart: 'b0a65a821c133df5.svg',
  comment: 'd48dca3717b50f68.svg',
  more: '24a35eee2733a79c.svg',
  moreActive: 'a03f57692686f0ec.svg',
  pinMark: '1d0e6d01a0b75aa3.svg',
  mutedMark: '7add46d92a79ee3d.svg',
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

function Icon({ name }: { name: keyof typeof icons }) {
  return <Image key={name} file={icons[name]} className="block max-w-none shrink-0" />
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
const initialTopic = { pinned: false, notifications: true, liked: false }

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

type ThreadMessage = { text: string; time: string; attachment?: File }

function ThreadAvatar({ community = false }: { community?: boolean }) {
  const mask = community ? '7d1c34db832e19c5.svg' : 'e608f23c452bbd35.svg'
  return (
    <span className={`relative block shrink-0 mask-no-repeat ${community ? 'size-5' : 'size-8'}`} style={{ maskImage: `url(${assetPathPrefix}/${mask})` }}>
      <Image file={community ? '9de250679d366322.png' : 'a36c721feabe90a9.png'} className="absolute inset-0 size-full object-cover" />
      {community && <span className="pointer-events-none absolute -inset-[1.5px]"><Image file="2e680f59721d001b.svg" /></span>}
    </span>
  )
}

function ThreadBubble({ message, own = false, first = false, grouped = false }: { message: ThreadMessage; own?: boolean; first?: boolean; grouped?: boolean }) {
  return (
    <div className={`flex ${own ? 'justify-end pl-8' : grouped ? 'pr-8 pl-10' : 'gap-2 pr-8'}`}>
      {!own && !grouped && <ThreadAvatar />}
      <div className={`flex min-w-0 flex-col items-start gap-1 ${own || grouped || !first ? 'w-full max-w-64' : ''}`}>
        {!own && !grouped && <p className={`${sf} flex flex-wrap gap-x-1 text-[12px]/4 text-muted`}><span>Марина Волкова</span><span>Админ</span></p>}
        <div className={`max-w-full rounded-bl-2xl rounded-tl-2xl px-3 pt-3 pb-2 ${own ? 'ml-auto rounded-br-2xl bg-[#232d25]' : 'bg-[#d6d6e512]'} ${first ? 'rounded-br-2xl' : ''} ${!own && !first ? `w-full ${grouped ? 'rounded-tr-lg rounded-br-2xl' : 'rounded-tr-2xl rounded-br-lg'}` : ''}`}>
          {message.text && <p className="text-[16px]/5 tracking-[-0.24px] break-words whitespace-pre-wrap">{message.text}</p>}
          {message.attachment && <ThreadAttachment file={message.attachment} />}
          <p className={`${sf} mt-2 text-right text-[12px]/4 text-muted`}>{message.time}</p>
        </div>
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

function ThreadPage({ topic, time, settings, messages, onBack, onToggle, onSend }: {
  topic: typeof topics[number]; time: string; settings: TopicState; messages: ThreadMessage[];
  onBack: () => void; onToggle: (key: keyof TopicState) => void; onSend: (message: ThreadMessage) => void;
}) {
  const [draft, setDraft] = useState('')
  const [attachment, setAttachment] = useState<File>()
  const [note, setNote] = useState('')
  const [options, setOptions] = useState(false)
  const back = useRef<HTMLButtonElement>(null)
  const more = useRef<HTMLButtonElement>(null)
  const optionGroup = useRef<HTMLDivElement>(null)
  const filePicker = useRef<HTMLInputElement>(null)
  const messageInput = useRef<HTMLInputElement>(null)
  const transcript = useRef<HTMLDivElement>(null)
  const copy = threadCopy[topic.id]
  const hasDraft = Boolean(draft.trim() || attachment)

  useEffect(() => { back.current?.focus({ preventScroll: true }) }, [])
  useEffect(() => {
    const scroll = transcript.current
    if (scroll) scroll.scrollTop = scroll.scrollHeight
  }, [messages.length])
  useEffect(() => {
    if (options) optionGroup.current?.querySelector('button')?.focus()
  }, [options])

  return (
    <main aria-labelledby="thread-title" className="col-start-1 row-start-1 flex min-h-0 min-w-0 flex-col bg-[#121213] pb-[104px]">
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
          <button ref={more} type="button" aria-label="Настройки ветки" aria-expanded={options} aria-controls={options ? 'thread-options' : undefined} onClick={() => setOptions(!options)} className="grid size-12 shrink-0 place-items-center rounded-full bg-[#e1e1f817] hover:bg-white/15"><Icon name="threadMore" /></button>
        </div>
        <div className="flex flex-col gap-0.5 px-3 pb-1">
          <div className="flex h-6 items-center gap-2 text-[14px]/[18px] tracking-[-0.08px] text-muted">
            <span>{time}</span>
            {!settings.notifications && <span role="img" aria-label="Уведомления отключены"><Icon name="mutedMark" /></span>}
            {settings.pinned && <span role="img" aria-label="Закреплено"><Icon name="pinMark" /></span>}
          </div>
          <p className="flex items-center gap-2 text-[13px]/4"><ThreadAvatar community />Плаванье | Альфа-Спорт</p>
          <p className="text-[14px]/[18px] tracking-[-0.08px]">{topic.title}</p>
        </div>
        {options && <div id="thread-options" ref={optionGroup} role="group" aria-label="Настройки ветки" className="absolute top-25 right-3 grid w-[251px] max-w-[calc(100%-24px)] gap-1 rounded-3xl bg-[#1e2b444d] p-2 backdrop-blur-md [@media(max-height:600px)]:top-15">
          <SwitchRow icon="pin" label="Закреп" checked={settings.pinned} onToggle={() => onToggle('pinned')} />
          <SwitchRow icon="bell" label="Уведомления" checked={settings.notifications} onToggle={() => onToggle('notifications')} />
        </div>}
      </header>

      <div ref={transcript} tabIndex={0} role="log" aria-label={`Сообщения: ${topic.title}`} className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4 pt-4 pb-4 [scrollbar-width:none] focus-visible:-outline-offset-2">
        <div className="mt-auto flex flex-col gap-4">
          <p className="text-center text-[14px]/5 tracking-[-0.08px] text-muted">21 ноября</p>
          <ThreadBubble first message={{ text: copy[0], time: '18:42' }} />
          <ThreadBubble own message={{ text: copy[1], time: '18:44' }} />
          <div className="grid gap-1">
            <ThreadBubble message={{ text: copy[2], time: '18:45' }} />
            <ThreadBubble grouped message={{ text: copy[3], time: '18:46' }} />
          </div>
          {messages.map((message, index) => <ThreadBubble key={index} own message={message} />)}
        </div>
      </div>
      <form className="mx-2 shrink-0" onSubmit={event => {
        event.preventDefault()
        if (!hasDraft) return
        onSend({ text: draft.trim(), attachment, time: new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit' }).format(new Date()) })
        setDraft('')
        setAttachment(undefined)
        setNote('')
        messageInput.current?.focus({ preventScroll: true })
      }}>
        {(attachment || note) && <div className="mb-1 flex items-center gap-2 rounded-xl bg-panel px-3 text-[14px]/5 text-muted">
          <span role="status" className="min-w-0 flex-1 py-2 break-words">{attachment ? `Вложение: ${attachment.name}` : note}</span>
          <button type="button" aria-label={attachment ? 'Удалить вложение' : 'Скрыть подсказку'} onClick={() => { setAttachment(undefined); setNote(''); messageInput.current?.focus() }} className="size-11 shrink-0 text-xl">×</button>
        </div>}
        <div className="flex items-center gap-2 rounded-full bg-panel p-1.5">
          <input ref={filePicker} type="file" hidden onChange={event => {
            const selected = event.target.files?.[0]
            if (selected) { setAttachment(selected); setNote(''); messageInput.current?.focus() }
            event.target.value = ''
          }} />
          <button type="button" aria-label="Прикрепить файл" onClick={() => filePicker.current?.click()} className="relative grid size-11 shrink-0 place-items-center rounded-full">
            <span className="absolute"><Icon name="composerCircle" /></span><span className="relative"><Icon name="paperclip" /></span>
          </button>
          <div className="flex h-10 min-w-0 flex-1 items-center rounded-full bg-[#121213] pl-4 pr-1">
            <input ref={messageInput} aria-label="Сообщение" placeholder="Сообщение" value={draft} onChange={event => setDraft(event.target.value)} enterKeyHint="send" className="h-full w-full min-w-0 font-roboto text-[16px]/5 tracking-[0.15px] placeholder:text-muted" style={{ fontVariationSettings: '"wdth" 100' }} />
            <button type="button" aria-label="Добавить реакцию" onClick={() => { setDraft(current => `${current} 👍`.trimStart()); messageInput.current?.focus() }} className="grid size-11 shrink-0 place-items-center rounded-full"><Icon name="sticker" /></button>
          </div>
          {hasDraft ? <button type="submit" aria-label="Отправить сообщение" className="grid size-11 shrink-0 place-items-center rounded-full bg-[#275da6] text-xl">↑</button>
            : <button type="button" aria-label="Голосовое сообщение" onClick={() => setNote('Запись голосовых сообщений недоступна в прототипе.')} className="relative grid size-11 shrink-0 place-items-center rounded-full">
              <span className="absolute"><Icon name="composerCircle" /></span><span className="relative"><Icon name="mic" /></span>
            </button>}
        </div>
      </form>
    </main>
  )
}

const keyboardRows = ['йцукенгшщзх', 'фывапролджэ', 'ячсмитьбю']

export default function App() {
  const [settings, setSettings] = useState<Record<number, TopicState>>({})
  const [menu, setMenu] = useState<number | null>(null)
  const [surface, setSurface] = useState<Surface | null>(null)
  const [showTopics, setShowTopics] = useState(false)
  const [threadId, setThreadId] = useState<number | null>(null)
  const [threadMessages, setThreadMessages] = useState<Record<number, ThreadMessage[]>>({})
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
    const nativeKeyboard = navigator.maxTouchPoints > 0 && /Android|iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)
    if (!nativeKeyboard) setSearchKeyboard(true)
  }

  function closeSearchKeyboard() {
    setSearchKeyboard(false)
    searchRef.current?.blur()
  }

  function typeSearchKey(key: string) {
    const input = searchRef.current
    if (!input) return
    const start = input.selectionStart ?? query.length
    const end = input.selectionEnd ?? start
    const from = key === '⌫' && start === end ? Math.max(0, start - 1) : start
    const insert = key === '⌫' ? '' : key
    setQuery(query.slice(0, from) + insert + query.slice(end))
    const cursor = from + insert.length
    requestAnimationFrame(() => input.setSelectionRange(cursor, cursor))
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
                    {!state.notifications && <span aria-label="Уведомления отключены" role="img"><Icon name="mutedMark" /></span>}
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
                    <button aria-label={`Открыть обсуждение: ${title}`} onClick={openTopic} className="relative flex h-5 items-center gap-1 after:absolute after:inset-y-[-12px] after:inset-x-[-4px] after:content-['']"><Icon name="comment" />{replies + (threadMessages[id]?.length ?? 0)}</button>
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

  const viewport = 'col-start-1 row-start-1 flex min-w-0 flex-col overflow-x-hidden overflow-y-auto overscroll-contain bg-[#121213] pb-28 [scroll-padding-block:16px_112px] [scrollbar-width:none] focus-visible:-outline-offset-2 [&>section]:shrink-0'
  const hideFeed = showTopics || threadId !== null

  return (
    <div lang="ru" className="grid min-h-dvh w-full grid-cols-[minmax(0,360px)] grid-rows-[min(100dvh,839px)] place-content-center bg-[#0d0d0e]">
      <main ref={feedRef} tabIndex={0} aria-label="Страница сообщества" inert={hideFeed} className={`${viewport} gap-2 ${hideFeed ? 'invisible' : ''}`}>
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
        <main aria-labelledby="topics-title" tabIndex={0} inert={threadId !== null} className={`${viewport} [scroll-padding-block-start:132px] ${searchKeyboard ? 'pb-60 [scroll-padding-block-end:240px]' : ''} ${threadId !== null ? 'invisible' : ''}`}>
          <header className="sticky top-0 z-30 shrink-0 bg-[#121213]/80 backdrop-blur-xl">
            <div className="flex items-center gap-3 px-3 pt-[52px] pb-6">
              <button ref={backRef} onClick={closeTopics} aria-label="Назад к сообществу" className="grid size-12 shrink-0 place-items-center rounded-full bg-[#e1e1f817] hover:bg-white/15"><Icon name="back" /></button>
              <h1 id="topics-title" className={`${medium} min-w-0 truncate pr-3 text-[26px]/8 tracking-[-0.38px]`}>Обсуждения</h1>
            </div>
          </header>
          <div className="shrink-0 px-4 pb-1">
            <label className="flex h-10 items-center gap-2 rounded-full bg-[#e1e1f817] px-3 focus-within:outline-2 focus-within:outline-[#81b9ff]">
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
      {threadId !== null && <ThreadPage key={threadId} topic={topics[threadId]} time={times[topics[threadId].date]} settings={settings[threadId] ?? initialTopic} messages={threadMessages[threadId] ?? []} onBack={closeThread} onToggle={key => toggle(threadId, key)} onSend={message => setThreadMessages(current => ({ ...current, [threadId]: [...(current[threadId] ?? []), message] }))} />}
      {showTopics && threadId === null && searchKeyboard ? (
        <div ref={keyboardRef} role="group" aria-label="Экранная клавиатура" onMouseDown={event => event.preventDefault()} onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== searchRef.current) setSearchKeyboard(false)
        }} onKeyDown={event => {
          if (event.key === 'Escape') closeSearchKeyboard()
        }} className="col-start-1 row-start-1 z-40 flex w-full flex-col gap-1.5 self-end border-t border-white/10 bg-[#242426] px-1.5 pt-2 pb-[max(12px,env(safe-area-inset-bottom))]">
          {keyboardRows.map((row, index) => (
            <div key={row} className="flex gap-1">
              {[...row, ...(index === 2 ? ['⌫'] : [])].map(key => (
                <button type="button" key={key} aria-label={key === '⌫' ? 'Удалить символ' : key} onClick={() => typeSearchKey(key)} className="min-h-11 min-w-0 flex-1 rounded-md bg-[#404044] text-[16px] active:bg-[#626269]">{key}</button>
              ))}
            </div>
          ))}
          <div className="flex gap-1">
            <button type="button" onClick={() => typeSearchKey(' ')} className="min-h-11 flex-1 rounded-md bg-[#404044] text-[14px]">Пробел</button>
            <button type="button" onClick={closeSearchKeyboard} className="min-h-11 min-w-24 rounded-md bg-[#275da6] px-3 text-[14px]">Найти</button>
          </div>
        </div>
      ) : <Toolbar onHome={() => threadId !== null ? closeThread() : showTopics ? closeTopics() : feedRef.current?.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })} />}
      {surface && <DetailDialog title={dialogTitle} onClose={() => setSurface(null)}>
        {surface.kind === 'events' && <EventList onOpen={index => setSurface({ kind: 'event', index })} />}
        {surface.kind === 'news' && <><Image key={surface.index} file={news[surface.index][0]} className="aspect-video w-full rounded-2xl object-cover" /><p className="mt-4 text-[14px]/5 text-muted">25 ноября • Маркетинг</p></>}
        {surface.kind === 'event' && <><Image key={surface.index} file={events[surface.index][0]} className="aspect-video w-full rounded-2xl object-cover" /><p className="mt-4 text-[14px]/5 text-muted">{events[surface.index][2]}</p></>}
      </DetailDialog>}
    </div>
  )
}
