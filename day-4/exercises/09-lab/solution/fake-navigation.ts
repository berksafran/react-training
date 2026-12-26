// Testlerde Next'in yönlendiricisi yok. next/navigation'ın yerine geçen sahteler:
// adres `navigation.search`'te durur, router.replace çağrıları `navigation.replace`'te birikir.
import { vi } from 'vitest';

export const navigation = {
  search: '',
  replace: vi.fn(),
};

export const notFound = vi.fn((): never => {
  throw new Error('NEXT_NOT_FOUND');
});

export const redirect = vi.fn();

export const useRouter = () => ({ replace: navigation.replace, push: vi.fn(), refresh: vi.fn() });

export const usePathname = () => '/members';

export const useSearchParams = () => new URLSearchParams(navigation.search);

/** Her testten sonra adresi ve kayıtlı çağrıları sıfırlar. */
export function resetNavigation() {
  navigation.search = '';
  vi.clearAllMocks();
}
