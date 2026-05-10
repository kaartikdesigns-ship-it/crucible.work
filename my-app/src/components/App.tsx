import { useEffect } from "react";
import { Router } from "../components/Router";

export default function App() {
  useEffect(() => {
    // Initialize authentication service
    console.log('Initializing AI Community Platform with backend integration...');
    // Add viewport meta tag for mobile responsiveness
    const viewport = document.querySelector('meta[name="viewport"]');
    if (!viewport) {
      const meta = document.createElement('meta');
      meta.name = 'viewport';
      meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
      document.head.appendChild(meta);
    }

    // Prevent zoom on iOS when focusing input fields
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach((input) => {
      input.addEventListener('focus', () => {
        if (window.innerWidth < 768) {
          const viewport = document.querySelector('meta[name="viewport"]') as HTMLMetaElement;
          if (viewport) {
            viewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
          }
        }
      });
    });



    // Initialize data seeding for demo
  }, []);

  return <Router />;
}