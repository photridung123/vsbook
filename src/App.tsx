import { ErrorBoundary } from './components/feedback/ErrorBoundary';
import { AppLayout } from './components/layout/AppLayout';
import { configurePDFWorker } from './config/pdfConfig';
import './styles/globals.css';
import './styles/animations.css';
import './styles/layout-fixes.css';

configurePDFWorker();

function App() {
  return (
    <ErrorBoundary>
      <AppLayout />
    </ErrorBoundary>
  );
}

export default App;
