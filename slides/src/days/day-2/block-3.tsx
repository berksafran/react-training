import { codeSlide, compareSlide, demoSlide, exerciseSlide, listSlide, sectionSlide } from '../../components/layouts';
import type { Slide } from '../../deck/types';
import { CascadeLadder } from '../../demos/CascadeLadder';
import { LayerDemo, layerDemoSteps } from '../../demos/LayerDemo';

const block = 'b3';

export const block3: Slide[] = [
  sectionSlide({
    id: 'b3-section',
    block,
    title: 'Blok 3',
    time: '13.30–15.00',
    heading: 'Styling, erişilebilirlik ve ref',
    points: [
      'React’te styling yaklaşımları',
      'SCSS Modules',
      'MotifUI ve tasarım token’ları',
      'Cascade ve @layer',
      'ref ile odak yönetimi',
    ],
  }),
  listSlide({
    id: 'styling-options',
    block,
    title: 'React’te styling yaklaşımları',
    items: [
      <span className="recap-row">
        <b>Global CSS</b>
        <span>her sınıf her yerde: isimler çakışır</span>
      </span>,
      <span className="recap-row">
        <b>CSS / SCSS Modules</b>
        <span>sınıflar bileşene özel · bizim seçimimiz</span>
      </span>,
      <span className="recap-row">
        <b>CSS-in-JS</b>
        <span>stil JS içinde: çalışma zamanı maliyeti</span>
      </span>,
      <span className="recap-row">
        <b>Utility sınıfları (Tailwind)</b>
        <span>stil JSX’in içinde, sınıf adlarıyla</span>
      </span>,
      <span className="recap-row">
        <b>Tasarım sistemi (MotifUI)</b>
        <span>hazır bileşenler ve ortak token’lar</span>
      </span>,
    ],
  }),
  compareSlide({
    id: 'css-modules',
    block,
    title: 'SCSS Modules: sınıflar bileşene özel',
    left: {
      label: 'ProfileCard.module.scss',
      tone: 'neutral',
      lang: 'scss',
      size: 'xs',
      code: `
.card {
  display: grid;
  padding: 12px;
  border: 1px solid #e3e6eb;
}

.inactive {
  opacity: 0.55;
}

.name {
  margin: 0;
}
`,
    },
    right: {
      label: 'ProfileCard.tsx',
      tone: 'neutral',
      lang: 'tsx',
      size: 'xs',
      code: `
import styles from './ProfileCard.module.scss';

export function ProfileCard({ member }: Props) {
  const className = member.isActive
    ? styles.card
    : \`\${styles.card} \${styles.inactive}\`;

  return (
    <article className={className}>
      <h3 className={styles.name}>{member.name}</h3>
    </article>
  );
}
`,
      annotations: [
        { line: 5, text: '→ "_card_x7f3a"', tone: 'type' },
        { line: 6, text: 'koşullu sınıf', tone: 'info' },
      ],
    },
    footer: (
      <p>
        Derleme sırasında her sınıfa benzersiz bir ad verilir. Başka bir dosyadaki <code>.card</code> ile asla çakışmaz.
      </p>
    ),
  }),
  codeSlide({
    id: 'scss-features',
    block,
    title: 'SCSS: kısaca ihtiyacımız olanlar',
    lang: 'scss',
    size: 'xs',
    code: `
// design/_tokens.scss
$space: 12px;
$accent: #0b4f8a;
// design/_mixins.scss
@use 'tokens';
@mixin focus-ring { outline: 3px solid tokens.$accent; }
// design/_index.scss
@forward 'tokens';
@forward 'mixins';
// ProfileCard.module.scss
@use 'design' as d;
.card {
  padding: d.$space;
  &:focus-within {
    @include d.focus-ring;
  }
}
`,
    focus: ['1-3', '4-6', '7-9', '10-11', '12-17'],
    annotations: [
      { line: 2, text: 'değişken: tekrar eden değer', tone: 'info', from: 0, to: 0 },
      { line: 6, text: 'mixin: tekrar eden kural bloğu', tone: 'info', from: 1, to: 1 },
      { line: 8, text: '@forward: klasörü tek giriş noktasından aç', tone: 'info', from: 2, to: 2 },
      { line: 11, text: '@use: isim alanıyla içeri al, @import değil', tone: 'good', from: 3, to: 3 },
      { line: 14, text: 'nesting yalnızca durumlar için, tek kat', tone: 'info', from: 4 },
    ],
  }),
  codeSlide({
    id: 'motif-setup',
    block,
    title: 'MotifUI: kurulum',
    lead: (
      <>
        Türksat’ın açık kaynak tasarım sistemi. Bileşenler ve prop tipleri:{' '}
        <a href="https://docs.motif-ui.com/">docs.motif-ui.com</a>
      </>
    ),
    lang: 'tsx',
    size: 'sm',
    filename: '10-lab/main.tsx',
    code: `
import '@motif-ui/react/themes/default-theme.css';
import { MotifProvider } from '@motif-ui/react';
import './app.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotifProvider>
      <TeamDirectory members={team} />
    </MotifProvider>
  </StrictMode>,
);
`,
    focus: ['1', '2,7,9', '3'],
    annotations: [
      { line: 1, text: 'tema: renk, boşluk ve yazı token’ları', tone: 'info', from: 0, to: 0 },
      { line: 7, text: 'bileşenlere ortak ayarları sağlar', tone: 'info', from: 1, to: 1 },
      { line: 3, text: 'bizim stillerimiz en son', tone: 'info', from: 2 },
    ],
  }),
  codeSlide({
    id: 'motif-chip',
    block,
    title: 'Departman etiketi: MotifUI Chip',
    lang: 'tsx',
    size: 'sm',
    filename: '08-motif/DepartmentTag.tsx',
    code: `
import { Chip } from '@motif-ui/react';

type ChipVariant = NonNullable<ComponentProps<typeof Chip>['variant']>;

const DEPARTMENT_VARIANTS = {
  Frontend: 'primary',
  Backend: 'secondary',
  Mobil: 'info',
  Tasarım: 'warning',
  Ürün: 'success',
} as const satisfies Record<Department, ChipVariant>;

export function DepartmentTag({ department }: { department: Department }) {
  return <Chip label={department} variant={DEPARTMENT_VARIANTS[department]} size="sm" />;
}
`,
    focus: ['3', '5-11', '11', '14'],
    annotations: [
      { line: 3, text: 'tipi kütüphanenin kendisinden oku, elle kopyalama', tone: 'type', from: 0, to: 0 },
      { line: 11, text: 'dünkü bonus: eksik departman = derleme hatası', tone: 'good', from: 2, to: 2 },
      { line: 14, text: 'label prop’u: children değil', tone: 'info', from: 3 },
    ],
  }),
  codeSlide({
    id: 'tokens',
    block,
    title: 'Tasarım token’ları: CSS değişkenleri',
    lead: 'Renk kodu yerine token’ın adını yazıyoruz. Tema değişince renk de değişir.',
    lang: 'css',
    size: 'sm',
    code: `
/* default-theme.css */
--base-colors-bluetheme-bluetheme-500: #0083cb;
--theme-color-semantic-primary-primary-500: var(--base-colors-bluetheme-bluetheme-500);

/* papyrus.css */
--base-colors-bluetheme-bluetheme-500: #c47854;

/* bizim kodumuz */
.avatar {
  background: var(--theme-color-semantic-primary-primary-500);
}
.avatar--danger {
  background: #dd0000;
}
`,
    focus: ['1-3', '5-6', '8-11', '12-14'],
    annotations: [
      { line: 3, text: 'anlamlı ad → temel renk', tone: 'info', from: 0, to: 0 },
      { line: 6, text: 'aynı ad, başka renk', tone: 'info', from: 1, to: 1 },
      { line: 10, text: 'papyrus’ta kendiliğinden kiremit rengi', tone: 'good', from: 2, to: 2 },
      { line: 13, text: 'sabit renk: tema değişse de kırmızı', tone: 'bad', from: 3 },
    ],
  }),
  demoSlide({
    id: 'cascade-order',
    block,
    title: 'Stiller çakışınca: cascade sırası',
    lead: 'Aynı özellik için birden fazla kural varsa tarayıcı yukarıdan aşağı bakar, ilk fark bulduğu basamakta karar verir.',
    steps: 5,
    render: (step) => <CascadeLadder step={step} />,
  }),
  demoSlide({
    id: 'layer-demo',
    block,
    title: 'Kim kazanır? Cascade ve @layer',
    lead: 'Etiketin köşelerini düzleştirmek ve rengini değiştirmek istiyoruz.',
    steps: layerDemoSteps,
    render: (step) => <LayerDemo step={step} />,
  }),
  codeSlide({
    id: 'layer-practice',
    block,
    title: 'MotifUI’yi güvenle override etmek',
    lead: (
      <>
        MotifUI’nin bütün bileşen stilleri <code>@layer motif-ui</code> içinde. Bizimkiler ondan sonraki bir katmanda.
      </>
    ),
    lang: 'css',
    size: 'md',
    filename: '08-motif/department-tag.css',
    code: `
@layer motif-ui, app;

@layer app {
  .department-tag {
    border-radius: 6px;
    font-weight: 600;
  }
}
`,
    side: () => (
      <ul className="side-list">
        <li>
          Sıra dosyanın en başında, tek satırda yazılı: <code>motif-ui</code> önce, <code>app</code> sonra.
        </li>
        <li>
          <code>!important</code> yok, <code>.mtf-…</code> gibi iç sınıf adları yok.
        </li>
        <li>
          DevTools’ta Styles panelinde her kuralın üstünde katman adı yazar.
        </li>
        <li>
          Dikkat: <code>!important</code> katman sırasını tersine çevirir. Önceki katmandaki <code>!important</code> kazanır.
        </li>
      </ul>
    ),
    sideWidth: 'wide',
  }),
  compareSlide({
    id: 'ref-prop',
    block,
    title: 'ref: React 19’da sıradan bir prop',
    left: {
      label: 'React 18 ve öncesi: forwardRef',
      tone: 'neutral',
      lang: 'tsx',
      size: 'xs',
      code: `
type Props = ComponentPropsWithoutRef<'input'> & {
  label: string;
};

export const SearchField = forwardRef<
  HTMLInputElement,
  Props
>(function SearchField({ label, ...rest }, ref) {
  return (
    <label>
      {label}
      <input ref={ref} {...rest} />
    </label>
  );
});
`,
    },
    right: {
      label: 'React 19',
      tone: 'good',
      lang: 'tsx',
      size: 'xs',
      code: `
type Props = ComponentPropsWithRef<'input'> & {
  label: string;
};

export function SearchField(props: Props) {
  const { label, ref, ...rest } = props;
  const id = useId();
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input id={id} ref={ref} {...rest} />
    </>
  );
}
`,
      annotations: [
        { line: 6, text: 'ref bir prop', tone: 'good' },
        { line: 7, text: 'benzersiz id', tone: 'good' },
      ],
    },
    footer: (
      <p>
        <code>ComponentPropsWithoutRef</code>: input’un aldığı her şey, ref hariç. <code>ComponentPropsWithRef</code>: ref dahil.
      </p>
    ),
    revealRight: true,
  }),
  codeSlide({
    id: 'focus-management',
    block,
    title: 'ref ile odak yönetimi',
    lead: 'Props’un yapamadığı işler için gerçek DOM elemanına uzanmak: odak, kaydırma, ölçüm.',
    lang: 'tsx',
    size: 'sm',
    filename: '09-focus/TeamToolbar.tsx',
    code: `
export function TeamToolbar({ onSearch }: { onSearch: (text: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);

  const clear = () => {
    if (!inputRef.current) return;
    inputRef.current.value = '';
    onSearch('');
    inputRef.current.focus();
  };

  return (
    <div className="toolbar">
      <SearchField ref={inputRef} label="İsimle ara" onChange={(e) => onSearch(e.target.value)} />
      <button type="button" onClick={clear}>Temizle</button>
    </div>
  );
}
`,
    focus: ['2', '13', '4-9', '8'],
    annotations: [
      { line: 2, text: 'ilk render’da null, sonra input elemanı', tone: 'type', from: 0, to: 0 },
      { line: 13, text: 'ref, SearchField üzerinden input’a ulaşır', tone: 'info', from: 1, to: 1 },
      { line: 8, text: 'odak, temizlenen kutuya geri döner', tone: 'good', from: 3 },
    ],
  }),
  exerciseSlide({
    id: 'ex-07-09',
    block,
    title: 'Alıştırma: SCSS Modules, MotifUI ve odak',
    minutes: 35,
    day: 'day-2',
    tasks: [
      {
        folder: '07-scss-modules',
        open: ['ProfileCard.tsx', 'ProfileCard.module.scss'],
        todo: [
          'Kartın stillerini SCSS modülüne taşıyalım.',
          'design/ klasöründeki token ve mixin’leri kullanalım.',
        ],
      },
      {
        folder: '08-motif',
        open: ['DepartmentTag.tsx', 'department-tag.css'],
        todo: [
          'Departmanı MotifUI Chip ile gösterelim.',
          'CSS önceliğini @layer ile düzenleyelim.',
        ],
      },
      {
        folder: '09-focus',
        open: ['SearchField.tsx', 'TeamToolbar.tsx'],
        todo: [
          'forwardRef kullanımını React 19 ref prop’una taşıyalım.',
          'Etiketi input’a bağlayalım ve Temizle’ye basınca odağı input’a döndürelim.',
        ],
      },
    ],
    tip: (
      <>
        Chip’in prop’ları için <a href="https://docs.motif-ui.com/">docs.motif-ui.com</a>
      </>
    ),
  }),
];
