// import 'bootstrap/dist/css/bootstrap.min.css';
// import '@/styles/globals.css';
// import Layout from '@/components/Layout';
// import { SWRConfig } from 'swr';
// import { Provider } from 'jotai'; // ✅ Import Jotai Provider

// export default function App({ Component, pageProps }) {
//   return (
//     <SWRConfig value={{
//       fetcher: async url => {
//         const res = await fetch(url);
//         if (!res.ok) {
//           const error = new Error('An error occurred while fetching the data.');
//           error.info = await res.json();
//           error.status = res.status;
//           throw error;
//         }
//         return res.json();
//       }
//     }}>
//       <Provider> {/* ✅ Wrap the app so Jotai works across pages */}
//         <Layout>
//           <Component {...pageProps} />
//         </Layout>
//       </Provider>
//     </SWRConfig>
//   );
// }


import 'bootstrap/dist/css/bootstrap.min.css';
import '@/styles/globals.css';
import Layout from '@/components/Layout';
import { SWRConfig } from 'swr';
import { Provider } from 'jotai';
import RouteGuard from '@/components/RouteGuard'; // ✅ add this

export default function App({ Component, pageProps }) {
  return (
    <SWRConfig
      value={{
        fetcher: async (url) => {
          const res = await fetch(url);
          if (!res.ok) {
            const error = new Error('An error occurred while fetching the data.');
            try { error.info = await res.json(); } catch {}
            error.status = res.status;
            throw error;
          }
          return res.json();
        },
      }}
    >
      <Provider>
        <Layout>
          {/* ✅ Protect pages + load atoms on mount */}
          <RouteGuard>
            <Component {...pageProps} />
          </RouteGuard>
        </Layout>
      </Provider>
    </SWRConfig>
  );
}
