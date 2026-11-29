import { useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LEGAL_SLUGS,
  getLegalContent,
  getLegalPath,
} from "@/shared/config/legal";
import { getToc, splitDocument } from "../model/toc";
import { LegalNav } from "./LegalNav";
import { LegalMarkdown } from "./LegalMarkdown";
import s from "./LegalPage.module.scss";

export function LegalPage() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!LEGAL_SLUGS.includes(slug)) {
    return <Navigate to={getLegalPath(LEGAL_SLUGS[0])} replace />;
  }

  const { intro, body } = splitDocument(
    getLegalContent(slug, i18n.resolvedLanguage)
  );
  const toc = getToc(body);

  return (
    <main className={s.page}>
      <h1 className={s.heading}>{t("legal.pageTitle")}</h1>
      <div className={s.grid}>
        <LegalNav />
        <article>
          <h2 className={s.docTitle}>{t(`legal.${slug}.title`)}</h2>
          <div className={`${s.content} ${s.intro}`}>
            <LegalMarkdown>{intro}</LegalMarkdown>
          </div>
          <ol className={s.toc}>
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.title}</a>
              </li>
            ))}
          </ol>
          <div className={s.content}>
            <LegalMarkdown>{body}</LegalMarkdown>
          </div>
        </article>
      </div>
    </main>
  );
}
