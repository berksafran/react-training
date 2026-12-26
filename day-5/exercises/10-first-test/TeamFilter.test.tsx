import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { team } from '../../shared/team';
import { TeamFilter } from './TeamFilter';

// Bütün hafta hazır testleri yeşile çevirdiniz. Bu dosyadaki testleri ise siz yazacaksınız.
//
// Her test aynı üç adımdan oluşur:
//   1. render: bileşeni ekrana koy.
//   2. Kullanıcı gibi davran: userEvent ile yaz, tıkla.
//   3. Ekranda görmeyi beklediğin şeyi sor ve expect ile kontrol et.
//
// Sorgu seçerken kullanıcının gördüğünden başlayın:
//   getByRole('button', { name: '…' })  >  getByLabelText('…')  >  getByText('…')
// Bulunamaması gereken bir şey için queryBy… kullanın: bulamayınca hata fırlatmaz, null döner.
//
// TODO: Aşağıdaki it.todo satırlarını sırayla gerçek testlere çevirin. İlk test örnek.

describe('TeamFilter', () => {
  it('ilk açılışta bütün ekibi listeler', () => {
    render(<TeamFilter members={team} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(team.length);
  });

  it.todo('isim yazınca listeyi süzer');

  it.todo('kaç kişi bulunduğunu söyler');

  it.todo('kimse eşleşmezse boş durumu gösterir ve liste kaybolur');

  it.todo('"Aramayı temizle" bütün ekibi geri getirir');
});

// userEvent'i ilk yazacağınız testte kullanacaksınız; o zamana kadar "kullanılmıyor" uyarısı vermesin.
void userEvent;
