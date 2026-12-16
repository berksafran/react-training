type Rung = {
  title: string;
  code: string;
  text: string;
  rule: string;
  tone: 'bad' | 'info' | 'good';
};

// Ordered from the strongest to the weakest: the browser walks down and stops at the first rung that differs.
const RUNGS: Rung[] = [
  {
    title: 'Önem',
    code: 'color: red !important;',
    text: 'Normal kuralların hepsini yener. Katmanlarda sıra tersine döner.',
    rule: 'Kullanmıyoruz',
    tone: 'bad',
  },
  {
    title: 'Satır içi stil',
    code: "style={{ color: 'red' }}",
    text: 'Seçiciden ve katmandan güçlü.',
    rule: 'Yalnızca çalışma anında hesaplanan değerler',
    tone: 'info',
  },
  {
    title: 'Katman',
    code: '@layer legacy, motif-ui, app;',
    text: 'Sonra gelen katman kazanır, seçici gücüne bakılmaz. Katmansız stil hepsinden güçlüdür.',
    rule: 'Sırayı biz belirliyoruz',
    tone: 'good',
  },
  {
    title: 'Seçici gücü',
    code: '#id  >  .sınıf  >  eleman',
    text: 'Daha özel seçici kazanır: önce id, sonra sınıf, sonra eleman sayılır.',
    rule: 'Tek sınıfta kalıyoruz',
    tone: 'good',
  },
  {
    title: 'Yazılış sırası',
    code: '.a { … }  /* sonra */  .a { … }',
    text: 'Her şey eşitse en sonda yazılan kazanır.',
    rule: 'Son çare',
    tone: 'info',
  },
];

/** Each step reveals one more rung, strongest first. */
export function CascadeLadder({ step }: { step: number }) {
  return (
    <div className="cl-demo">
      <ol className="cl-ladder">
        {RUNGS.map((rung, index) => (
          <li
            key={rung.title}
            className={`cl-rung cl-rung--${rung.tone}${index > step ? ' is-hidden' : ''}${index === step ? ' is-current' : ''}`}
          >
            <span className="cl-num">{index + 1}</span>
            <div className="cl-main">
              <p className="cl-title">{rung.title}</p>
              <p className="cl-text">{rung.text}</p>
            </div>
            <code className="cl-code">{rung.code}</code>
            <span className="cl-rule">{rung.rule}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
