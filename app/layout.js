'use client';
import { Provider } from 'react-redux';
import { store } from '../Store/Index';   // ✅ make sure path is correct

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* ✅ Pass the store object here */}
        <Provider store={store}>
          {children}
        </Provider>
      </body>
    </html>
  );
}
