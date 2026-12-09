/**
 * Bonus 1 · İskelet liste.
 * TODO SkeletonList: kartlar biçiminde `count` (varsayılan 3) yer tutucu satır içeren bir
 * <ul aria-busy="true" aria-label="Ekip yükleniyor">. Stilleri bir SkeletonList.module.scss dosyasında
 * durur; animasyon varsa prefers-reduced-motion'a uymalı.
 * TODO MotifSkeletonList: aynı liste, her satırı bir MotifUI <Skeleton />. Sonra ikisinin karşılaştırması.
 */
type SkeletonListProps = { count?: number };

export function SkeletonList({ count = 3 }: SkeletonListProps) {
  void count;
  return null;
}

export function MotifSkeletonList({ count = 3 }: SkeletonListProps) {
  void count;
  return null;
}
