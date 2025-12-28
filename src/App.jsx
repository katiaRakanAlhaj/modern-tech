import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import Wrapper from "./wrapper/wrapper";
import Home from "./pages/home";
import About from "./pages/about";
import Projects from "./pages/prjects";
import Contact from "./pages/contact";
import SingleProject from "./pages/singleProject";
import Services from "./pages/services";
import SingleServcie from "./pages/SingleService";
import i18n from "./i18n";
import { useState } from "react";
import { MyContext } from "./component/store";

// 🟨 React Query setup
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import i18next from "i18next";
import OrganizationalStructure from "./pages/Organizational_structure";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // ❌ لا تعيد الجلب عند الرجوع للنافذة (لتقليل استهلاك الإنترنت)
      refetchOnWindowFocus: false,

      // ✅ البيانات تعتبر حديثة لمدة 5 دقائق (لن يعيد الجلب خلال هذه الفترة)
      staleTime: 1000 * 60 * 5, // 5 دقائق

      // ✅ حتى لو النافذة غير مفعلة (في الخلفية)
      refetchIntervalInBackground: true,

      // ✅ محاولات إعادة الجلب في حالة الخطأ (مفيدة للاتصال الضعيف)
      retry: 2,
    },
  },
});

// const queryClient = new QueryClient({
//   defaultOptions: {
//     queries: {
//       refetchOnWindowFocus: false,
//       staleTime: Infinity, // Data will always be considered fresh
//       refetchInterval: false, // Ensures no polling
//     },
//   },
// });

function App() {
  const [language, setLanguage] = useState(false);
  const fontFamily =
    i18next.language === "en" ? "Lato, sans-serif" : "Cairo, sans-serif";

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path="/" element={<Wrapper />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/project" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/project/:id" element={<SingleProject />} />
          <Route path="/services" element={<Services />} />
          <Route path="/service/:id" element={<SingleServcie />} />
          <Route path="/organizational" element={<OrganizationalStructure />} />
        </Route>
      </Route>
    )
  );

  return (
    <QueryClientProvider client={queryClient}>
      <div
        style={{ fontFamily: fontFamily }}
        dir={i18n.language === "ar" ? "rtl" : "ltr"}
      >
        <MyContext.Provider value={{ language, setLanguage }}>
          <RouterProvider router={router} />
        </MyContext.Provider>
      </div>

      {/* 🛠 Optional DevTools for debugging */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
