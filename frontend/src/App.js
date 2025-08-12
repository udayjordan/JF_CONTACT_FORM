import { BrowserRouter as Router } from 'react-router-dom';
import ContactForm from './components/ContactForm';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <main>
          <ContactForm />
        </main>
      </div>
    </Router>
  );
}

export default App;
