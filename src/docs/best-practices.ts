export interface BestPracticeGroup {
  do: string[];
  dont: string[];
}

export const BEST_PRACTICES: Record<string, BestPracticeGroup> = {
  colors: {
    do: [
      "意味のある状態（Primary / Danger / Success / Warning / Info）には必ずセマンティックトークンを使う。",
      "スライド資料や外部ツールへ転用する場合は、ライトモード・ダークモードそれぞれの Hex 値を一貫して使う。",
      "フォーカスリング（--focus-ring）や境界線（--neutral-border-strong）のコントラストを上書きで弱めない。",
    ],
    dont: [
      "色だけで状態やエラーを伝えない（アイコンやラベル文言を併用する）。",
      "ライトモード用のトークンとダークモード用の Hex 値を混在させない。",
    ],
  },
  typography: {
    do: [
      "サイズ・行高・字間がセットになった 6 段階トークン（text-display 〜 text-caption）を使う。",
      "ID・金額・日付・コードなど桁揃えが重要な列には font-mono と tabular-nums を併用する。",
      "見出しは font-bold、UI 操作は font-medium、本文は font-normal と役割でウェイトを揃える。",
    ],
    dont: [
      "任意の px 値（text-[15px] など）を場当たり的に混ぜてタイプスケールを崩さない。",
      "本文の長文に font-bold や狭い行高を適用しない。",
    ],
  },
  button: {
    do: [
      "1 つの画面・ダイアログ内の Primary ボタンは原則 1 つに絞り、主要アクションを明確にする。",
      "補助操作には Secondary、ツールバーや高密度 UI の軽い操作には Ghost を使う。",
      "破壊的操作の確認ボタンには Danger、一覧やツールバー上の削除トリガーには Danger Outline を使う。",
      'アイコンのみのボタン（size="icon*"）には必ず aria-label でアクセシブル名を付与する。',
    ],
    dont: [
      "同じ重要度に見せたい補助ボタンを複数すべて Primary にしない。",
      "リンク遷移（ページ移動）には Button を使わず、意味に応じて <a> 要素を使う。",
    ],
  },
  rating: {
    do: [
      "0.5 刻みの入力が必要な場合は step={0.5} を明示する。",
      "平均スコアの表示など編集不可の場面では readOnly と getValueLabel を指定する。",
      "フォーム内で使う場合は FieldLabel と組み合わせるか aria-label で評価対象を明示する。",
    ],
    dont: [
      "ラベルなしで星だけを配置しない（スクリーンリーダーやエージェントが対象を識別できない）。",
      "1 刻みの入力に対して 3.5 のような半端な初期値を渡さない。",
    ],
  },
  badge: {
    do: [
      "公開中・処理中・完了・要確認・エラーなど、状態（ステータス）の識別に使う。",
      'テーブルや一覧など密度が高い画面では variant="dot" を使って視覚ノイズを抑える。',
    ],
    dont: [
      "単なるラベル・所属チーム名・トークン名・カウンターなどの装飾目的で使わない。",
      "押せるボタンやフィルターチップの代わりに Badge を使わない。",
    ],
  },
  "date-picker": {
    do: [
      "inputLabel で入力欄の名前を明示し、必要に応じて showHint で入力形式のヒントを表示する。",
      '日本語環境ではデフォルトの locale="ja-JP" をそのまま使い、他言語対応時のみ props で上書きする。',
    ],
    dont: [
      "キーボードからの直接入力を塞ぐような独自ラッパーを重ねない。",
      '日付範囲が必要なときに単一選択を 2 つ並べない（Calendar の mode="range" を検討する）。',
    ],
  },
};
