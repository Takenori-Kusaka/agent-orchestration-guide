export default (L) => {
  L.cover({});
  L.section('Part 0 試し');
  L.divider('PART 0', '道具の動作確認', '組み立てが通るかを確かめる', ['組み立ては通るか'], '道具の動作確認のための扉です。本番では差し替えます。'.repeat(4));
  {
    const s = L.content('道具は組み立てまで通った', { lead: '中身は仮のもの', notes: 'ノート。'.repeat(60), refs: { doc: '確認用' } });
    L.flow(s, [{ t: '人が依頼', d: '背景と完了条件', kind: 'human' }, { t: 'リーダー', d: '依頼書を書く', kind: 'machine' }, { t: 'メンバー', d: '実装と検証', kind: 'machine' }], { x: 0.6, y: 2.2, w: 12.1, h: 2.2 });
  }
};
