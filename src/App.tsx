import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { CheckoutAuditPage } from "./pages/CheckoutAuditPage";
import { CommerceAuditPage } from "./pages/CommerceAuditPage";
import { InsightsPage } from "./pages/InsightsPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ThanksPage } from "./pages/ThanksPage";

export function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/digital/insights" replace />} />
        <Route path="/digital/insights" element={<InsightsPage />} />
        <Route path="/digital/insights/checkout-audit" element={<CheckoutAuditPage />} />
        <Route path="/subscribe/thanks" element={<ThanksPage />} />
        <Route path="/digital/commerce-audit" element={<CommerceAuditPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
