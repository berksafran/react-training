import { createRoot } from 'react-dom/client';
import { team } from '../../../shared/team';
import { TeamBoard } from './TeamBoard';
import './app.css';

// No StrictMode here on purpose: it renders every component twice in development, and the counters on
// screen would show double the real number of renders.
createRoot(document.getElementById('root')!).render(<TeamBoard members={team} />);
